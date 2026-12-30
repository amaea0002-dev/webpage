import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const artwork = JSON.parse(readFileSync(new URL('./signature-artwork.json', import.meta.url), 'utf8'))

test('the signature pen never pauses or runs backwards', () => {
  for (const { strokes, tailStroke, taglineDelay, complete } of artwork.variants) {
    strokes.forEach((stroke: { delay: number; duration: number; frames: { at: number; offset: number }[] }, index: number) => {
      const next = strokes[index + 1]
      if (next) assert.ok(Math.abs(stroke.delay + stroke.duration - next.delay) < 0.01, `gap after stroke ${index}`)
      assert.deepEqual([stroke.frames[0], stroke.frames.at(-1)], [{ at: 0, offset: 100 }, { at: 100, offset: 0 }])
      stroke.frames.slice(1).forEach((frame, k) => assert.ok(frame.at > stroke.frames[k].at && frame.offset < stroke.frames[k].offset))
    })
    const line = strokes[tailStroke]
    assert.equal(tailStroke, strokes.length - 1)
    assert.ok(taglineDelay > line.delay && taglineDelay < complete)
    assert.ok(Math.abs(line.delay + line.duration - complete) < 1)
  }
})
