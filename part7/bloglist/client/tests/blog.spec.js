import { test, expect } from '@playwright/test'

const BACKEND_URL = 'http://localhost:3001'

const loginWith = async (page, username, password) => {
  await page.goto('/login')
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
  await expect(page.getByText(/logged in/)).toBeVisible()
}

const createBlog = async (page, title, author, url) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'new blog' }).click()
  await page.getByLabel('title').fill(title)
  await page.getByLabel('author').fill(author)
  await page.getByLabel('url').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
  await expect(page.getByText(`${title} ${author}`)).toBeVisible()
}

// Exercises 5.17-5.23 were written against the app before routing was
// added; exercise 5.28 fixes them for the routed app (login at /login,
// a single blog view at /blogs/:id, the create form on the front page
// and at /create).
test.describe('Blog app', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post(`${BACKEND_URL}/api/testing/reset`)
    await request.post(`${BACKEND_URL}/api/users`, {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen',
      },
    })
    await page.goto('/')
  })

  test('5.17 login form is shown', async ({ page }) => {
    await page.goto('/login')
    await expect(page.getByText('Log in to application')).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
  })

  test('5.18 login succeeds with correct credentials', async ({ page }) => {
    await loginWith(page, 'mluukkai', 'salainen')
    await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
  })

  test('5.18 login fails with wrong credentials', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('username').fill('mluukkai')
    await page.getByLabel('password').fill('wrong')
    await page.getByRole('button', { name: 'login' }).click()
    await expect(page.locator('.error')).toContainText(
      'wrong username or password'
    )
    await expect(page.locator('.error')).toHaveCSS('border-style', 'solid')
    await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
  })

  test('5.19 a blog can be created', async ({ page }) => {
    await loginWith(page, 'mluukkai', 'salainen')
    await createBlog(
      page,
      'a blog created by playwright',
      'Playwright Author',
      'http://example.com/playwright'
    )
    await expect(
      page.getByText('a blog created by playwright Playwright Author')
    ).toBeVisible()
  })

  test('5.20 a blog can be liked', async ({ page }) => {
    await loginWith(page, 'mluukkai', 'salainen')
    await createBlog(
      page,
      'likable blog',
      'Like Author',
      'http://example.com/like'
    )
    await page.getByText('likable blog Like Author').click()
    await expect(page.getByText(/likes 0/)).toBeVisible()
    await page.getByRole('button', { name: 'like' }).click()
    await expect(page.getByText(/likes 1/)).toBeVisible()
  })

  test('5.21 a blog can be deleted by its creator', async ({ page }) => {
    await loginWith(page, 'mluukkai', 'salainen')
    await createBlog(
      page,
      'deletable blog',
      'Delete Author',
      'http://example.com/delete'
    )
    await page.getByText('deletable blog Delete Author').click()
    page.on('dialog', (dialog) => dialog.accept())
    await page.getByRole('button', { name: 'remove' }).click()
    await expect(
      page.getByText('deletable blog Delete Author')
    ).not.toBeVisible()
  })

  test('5.22 only the creator can see the delete button', async ({
    page,
    request,
  }) => {
    await loginWith(page, 'mluukkai', 'salainen')
    await createBlog(
      page,
      'creator only blog',
      'Creator Author',
      'http://example.com/creator'
    )
    await page.getByText('creator only blog Creator Author').click()
    await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()
    await request.post(`${BACKEND_URL}/api/users`, {
      data: { name: 'Other User', username: 'other', password: 'salainen' },
    })
    await page.getByRole('button', { name: 'logout' }).click()
    await loginWith(page, 'other', 'salainen')
    await page.goto('/')
    await page.getByText('creator only blog Creator Author').click()
    await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
  })

  test('5.23 blogs are ordered by likes, most likes first', async ({
    page,
    request,
  }) => {
    const loginResponse = await request.post(`${BACKEND_URL}/api/login`, {
      data: { username: 'mluukkai', password: 'salainen' },
    })
    const { token } = await loginResponse.json()
    const blogs = [
      {
        title: 'least liked',
        author: 'A',
        url: 'http://example.com/1',
        likes: 1,
      },
      {
        title: 'most liked',
        author: 'B',
        url: 'http://example.com/2',
        likes: 10,
      },
      {
        title: 'middle liked',
        author: 'C',
        url: 'http://example.com/3',
        likes: 5,
      },
    ]
    for (const blog of blogs) {
      await request.post(`${BACKEND_URL}/api/blogs`, {
        data: blog,
        headers: { Authorization: `Bearer ${token}` },
      })
    }
    await page.goto('/')
    const titles = page.locator('.blog')
    await expect(titles.nth(0)).toContainText('most liked')
    await expect(titles.nth(1)).toContainText('middle liked')
    await expect(titles.nth(2)).toContainText('least liked')
  })
})
