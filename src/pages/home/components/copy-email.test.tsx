import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ContactSection } from './contact-section'

const email = 'marcosphip7@gmail.com'
const errorMessage =
  'Não foi possível copiar. O endereço foi selecionado: use Ctrl+C (⌘C no Mac).'

/** A clipboard whose every write the test settles by hand. */
function fakeClipboard() {
  const writes: { text: string; resolve: () => void; reject: () => void }[] = []
  vi.stubGlobal('navigator', {
    clipboard: {
      writeText: (text: string) =>
        new Promise<void>((resolve, reject) => {
          writes.push({ text, resolve, reject: () => reject(new Error('denied')) })
        }),
    },
  })
  return writes
}

const button = () => screen.getByRole('button')
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))
const click = async () => {
  fireEvent.click(button())
  await wait(0)
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  window.getSelection()?.removeAllRanges()
})

describe('copy e-mail', () => {
  it('CONTACT-04 copies the address, confirms it and returns to the default after 2000ms', async () => {
    const writes = fakeClipboard()
    render(<ContactSection />)

    expect(button()).toHaveAccessibleName('Copiar e-mail')
    await click()
    writes[0].resolve()
    await wait(0)
    expect(writes.map((write) => write.text)).toEqual([email])
    expect(button()).toHaveAccessibleName('E-mail copiado')
    expect(screen.getByText('E-mail copiado para a área de transferência.')).toHaveAttribute(
      'aria-live',
      'polite',
    )

    await wait(1999)
    expect(button()).toHaveAccessibleName('E-mail copiado')
    await wait(1)
    expect(button()).toHaveAccessibleName('Copiar e-mail')
    expect(screen.queryByText('E-mail copiado para a área de transferência.')).not.toBeInTheDocument()
  })

  it('CONTACT-05 shows "Copiando…" only after 150ms and ignores clicks until it ends', async () => {
    const writes = fakeClipboard()
    render(<ContactSection />)

    await click()
    await wait(149)
    expect(button()).toHaveAccessibleName('Copiar e-mail')
    expect(button()).toHaveAttribute('aria-busy', 'false')
    await wait(1)
    expect(button()).toHaveAccessibleName('Copiando…')
    expect(button()).toHaveAttribute('aria-busy', 'true')

    await click()
    expect(writes).toHaveLength(1)
    writes[0].resolve()
    await wait(0)
    expect(button()).toHaveAccessibleName('E-mail copiado')
    expect(button()).toHaveAttribute('aria-busy', 'false')
  })

  it('CONTACT-06 on failure selects the address and explains the shortcut for 4000ms', async () => {
    const writes = fakeClipboard()
    render(<ContactSection />)

    await click()
    writes[0].reject()
    await wait(0)
    expect(button()).toHaveAccessibleName('Tente de novo')
    expect(screen.getByText(errorMessage)).toHaveAttribute('aria-live', 'polite')
    expect(window.getSelection()?.toString()).toBe(email)

    await wait(3999)
    expect(button()).toHaveAccessibleName('Tente de novo')
    await wait(1)
    expect(button()).toHaveAccessibleName('Copiar e-mail')
  })

  it('CONTACT-06 treats a browser without the clipboard API as a failure', async () => {
    vi.stubGlobal('navigator', {})
    render(<ContactSection />)

    await click()
    expect(button()).toHaveAccessibleName('Tente de novo')
    expect(window.getSelection()?.toString()).toBe(email)
  })

  it('CONTACT-06 the next click leaves the error and tries again', async () => {
    const writes = fakeClipboard()
    render(<ContactSection />)

    await click()
    writes[0].reject()
    await wait(0)
    await click()
    expect(button()).toHaveAccessibleName('Copiar e-mail')
    expect(screen.queryByText(errorMessage)).not.toBeInTheDocument()
    writes[1].resolve()
    await wait(0)
    expect(button()).toHaveAccessibleName('E-mail copiado')
  })

  it('CONTACT-07 a click during the success copies again and restarts the 2000ms', async () => {
    const writes = fakeClipboard()
    render(<ContactSection />)

    await click()
    writes[0].resolve()
    await wait(1500)
    await click()
    expect(writes.map((write) => write.text)).toEqual([email, email])
    writes[1].resolve()
    await wait(1999)
    expect(button()).toHaveAccessibleName('E-mail copiado')
    await wait(1)
    expect(button()).toHaveAccessibleName('Copiar e-mail')
  })
})
