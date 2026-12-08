import axios from 'axios';
import { useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import type { FormEvent } from 'react';
import { create, getAll } from './services/diaries';
import {
  Visibility,
  Weather,
  type DiaryEntry,
  type NewDiaryEntry,
} from './types';

const weatherOptions = Object.values(Weather);
const visibilityOptions = Object.values(Visibility);

const App = (): ReactElement => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather>(Weather.Sunny);
  const [visibility, setVisibility] = useState<Visibility>(Visibility.Great);
  const [comment, setComment] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    void getAll().then((data) => setDiaries(data));
  }, []);

  const addDiary = (event: FormEvent): void => {
    event.preventDefault();
    const newDiary: NewDiaryEntry = {
      date,
      weather,
      visibility,
      comment: comment === '' ? undefined : comment,
    };
    void create(newDiary)
      .then((created) => {
        setDiaries(diaries.concat(created));
        setDate('');
        setComment('');
        setNotification(null);
      })
      .catch((error: unknown) => {
        if (axios.isAxiosError(error)) {
          const data: unknown = error.response?.data;
          if (data && typeof data === 'object' && 'error' in data) {
            const message: unknown = data.error;
            setNotification(
              typeof message === 'string'
                ? message
                : JSON.stringify(message),
            );
            return;
          }
          setNotification(error.message);
          return;
        }
        setNotification('Unknown error');
      });
  };

  return (
    <div>
      <h1>Flight diaries</h1>
      {notification && (
        <div style={{ color: 'red' }}>{notification}</div>
      )}
      <h2>Add new entry</h2>
      <form onSubmit={addDiary}>
        <div>
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
        <div>
          <span>Weather</span>
          {weatherOptions.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="weather"
                value={option}
                checked={weather === option}
                onChange={() => setWeather(option)}
              />
              {option}
            </label>
          ))}
        </div>
        <div>
          <span>Visibility</span>
          {visibilityOptions.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="visibility"
                value={option}
                checked={visibility === option}
                onChange={() => setVisibility(option)}
              />
              {option}
            </label>
          ))}
        </div>
        <div>
          <label htmlFor="comment">Comment</label>
          <input
            id="comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          />
        </div>
        <button type="submit">Add</button>
      </form>
      <h2>Diary entries</h2>
      <ul>
        {diaries.map((diary) => (
          <li key={diary.id}>
            <b>{diary.date}</b> {diary.weather}, visibility: {diary.visibility}
            {diary.comment ? ` (${diary.comment})` : ''}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
