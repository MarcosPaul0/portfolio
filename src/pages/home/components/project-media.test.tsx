import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { getProjects } from '@/services/projects'
import { intersect } from '@/test/intersection'
import { fakePlayback, matchMedia } from '@/test/media'

import { ProjectsSection } from './projects-section'

const cards = () => [...screen.getByRole('list', { name: 'Projetos' }).children] as HTMLElement[]
const videoOf = (card: HTMLElement) => card.querySelector('video')!

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('project previews', () => {
  it('MEDIA-01 the three projects have their own mock video and the badge', () => {
    render(<ProjectsSection />)

    expect(cards().map((card) => videoOf(card).getAttribute('src'))).toEqual([
      expect.stringMatching(/previews\/unidash\.webm$/),
      expect.stringMatching(/previews\/brief-me\.webm$/),
      expect.stringMatching(/previews\/magic-formula\.webm$/),
    ])
    for (const card of cards()) {
      expect(within(card).getByText('Prévia em vídeo')).toBeInTheDocument()
    }
  })

  it('MEDIA-01 a project without a video shows no badge and no player', () => {
    render(<ProjectsSection projects={[{ ...getProjects()[0], previewVideo: undefined }]} />)

    expect(screen.queryByText('Prévia em vídeo')).not.toBeInTheDocument()
    expect(document.querySelector('video')).toBeNull()
  })

  it('MEDIA-02 plays muted, inline and in loop on hover, and pauses without rewinding on leave', async () => {
    fakePlayback({ ready: true })
    const user = userEvent.setup()
    render(<ProjectsSection />)
    const [first, second] = cards()
    const video = videoOf(first)

    expect(video.paused).toBe(true)
    await user.hover(first)
    expect(video.paused).toBe(false)
    expect(video.muted).toBe(true)
    expect(video.loop).toBe(true)
    expect(video).toHaveAttribute('playsinline')
    expect(videoOf(second).paused).toBe(true)

    video.currentTime = 1.5
    await user.unhover(first)
    expect(video.paused).toBe(true)
    expect(video.currentTime).toBe(1.5)
  })

  it('MEDIA-02 plays while the focus is inside the card', async () => {
    fakePlayback({ ready: true })
    const user = userEvent.setup()
    render(<ProjectsSection />)
    const [first, second] = cards()

    await user.tab()
    expect(within(first).getByRole('link', { name: 'Código' })).toHaveFocus()
    expect(videoOf(first).paused).toBe(false)
    await user.tab()
    expect(within(first).getByRole('button', { name: 'Ver online' })).toHaveFocus()
    expect(videoOf(first).paused).toBe(false)
    await user.tab()
    expect(videoOf(first).paused).toBe(true)
    expect(videoOf(second).paused).toBe(false)
  })

  it('MEDIA-03 loads nothing until the card enters the screen', () => {
    render(<ProjectsSection />)
    const [first, second] = cards().map(videoOf)

    expect(first).toHaveAttribute('preload', 'none')
    act(() => intersect(first, true))
    expect(first).toHaveAttribute('preload', 'auto')
    expect(second).toHaveAttribute('preload', 'none')
  })

  it('MEDIA-04 shows the skeleton while the requested video has no data', async () => {
    const { deliver } = fakePlayback({ ready: false })
    const user = userEvent.setup()
    render(<ProjectsSection />)
    const [first] = cards()

    expect(within(first).queryByTestId('preview-skeleton')).not.toBeInTheDocument()
    await user.hover(first)
    expect(within(first).getByTestId('preview-skeleton')).toHaveClass('absolute', 'inset-0')
    deliver(videoOf(first))
    expect(within(first).queryByTestId('preview-skeleton')).not.toBeInTheDocument()
  })

  it('MEDIA-04 drops the skeleton when the visitor leaves before the data arrives', async () => {
    fakePlayback({ ready: false })
    const user = userEvent.setup()
    render(<ProjectsSection />)
    const [first] = cards()

    await user.hover(first)
    await user.unhover(first)
    expect(within(first).queryByTestId('preview-skeleton')).not.toBeInTheDocument()
  })

  it('MEDIA-05 a broken video becomes "Prévia indisponível" and the card keeps working', async () => {
    const user = userEvent.setup()
    render(<ProjectsSection />)
    const second = cards()[1]

    fireEvent.error(videoOf(second))
    expect(within(second).getByText('Prévia indisponível')).toBeInTheDocument()
    expect(within(second).queryByText('Prévia em vídeo')).not.toBeInTheDocument()

    await user.click(within(second).getByRole('button', { name: 'Ver BriefMe em destaque' }))
    expect(within(cards()[0]).getByText('Prévia indisponível')).toBeInTheDocument()
    expect(within(cards()[0]).getAllByRole('term')).toHaveLength(3)
    expect(within(cards()[0]).getByRole('link', { name: 'Código' })).toBeInTheDocument()
  })

  it.each(['prefers-reduced-motion: reduce', 'hover: none'])(
    'MEDIA-06 with "%s" only the button plays and pauses the video',
    async (feature) => {
      matchMedia(feature)
      fakePlayback({ ready: true })
      const user = userEvent.setup()
      render(<ProjectsSection />)
      const [first] = cards()
      const video = videoOf(first)

      expect(within(first).queryByText('Prévia em vídeo')).not.toBeInTheDocument()
      await user.hover(first)
      within(first).getByRole('link', { name: 'Código' }).focus()
      expect(video.paused).toBe(true)

      await user.click(within(first).getByRole('button', { name: 'Reproduzir prévia' }))
      expect(video.paused).toBe(false)
      await user.click(within(first).getByRole('button', { name: 'Pausar prévia' }))
      expect(video.paused).toBe(true)
      expect(within(first).getByRole('button', { name: 'Reproduzir prévia' })).toBeInTheDocument()
    },
  )
})
