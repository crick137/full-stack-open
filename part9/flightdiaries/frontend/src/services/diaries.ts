import axios from 'axios';
import type { DiaryEntry, NewDiaryEntry } from '../types';

const baseUrl = 'http://localhost:3000/api/diaries';

export const getAll = async (): Promise<DiaryEntry[]> => {
  const { data } = await axios.get<DiaryEntry[]>(baseUrl);
  return data;
};

export const create = async (
  newDiary: NewDiaryEntry,
): Promise<DiaryEntry> => {
  const { data } = await axios.post<DiaryEntry>(baseUrl, newDiary);
  return data;
};
