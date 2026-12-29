import test from 'tape'
import { jqkill } from '@vanillaes/jqkill'
import { readFixture } from './index.js'

const consoleError = console.error
let errorOutput = []

const basic = readFixture('basic.js')
const chain = readFixture('chain.js')
const util = readFixture('util.js')
const semiColon = readFixture('semi-colon.js')
const mixed = readFixture('mixed.js')
const row1 = readFixture('row1.js')
const row2 = readFixture('row2.js')
const row3 = readFixture('row3.js')
const col1 = readFixture('col1.js')
const col2 = readFixture('col2.js')
const col3 = readFixture('col3.js')
const multi1 = readFixture('multi1.js')
const multi2 = readFixture('multi2.js')
const multi3 = readFixture('multi3.js')

test('setup', (t) => {
  console.error = e => { errorOutput.push(e) }
  t.end()
})

test('Basic - should work with a jQuery selector', async (t) => {
  const expect = [
    '1:1: $(\'#test\')'
  ]
  jqkill(basic)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Chain - should work with a jQuery chain', async (t) => {
  const expect = [
    '1:1: $(\'#test\').html( "Next Step..." )'
  ]
  jqkill(chain)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Util - should work with a jQuery utility method', async (t) => {
  const expect = [
    '1:1: $.csv(\'string\')'
  ]
  jqkill(util)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('SemiColon - should work with a semicolon at the end', async (t) => {
  const expect = [
    '1:1: $(\'#test\')'
  ]
  jqkill(semiColon)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Mixed - should work with all jQuery forms intermixed', async (t) => {
  const expect = [
    '1:1: $(\'#test\')',
    '2:1: $(\'#test\').html( "Next Step..." )',
    '3:1: $.csv(\'string\')'
  ]
  jqkill(mixed)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Row1 - should display the correct row value', async (t) => {
  const expect = [
    '3:1: $(\'#test\')'
  ]
  jqkill(row1)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Row2 - should display the correct row value with a chain', async (t) => {
  const expect = [
    '3:1: $(\'#test\').html( "Next Step..." )'
  ]
  jqkill(row2)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Row3 - should display the correct row value with a util method', async (t) => {
  const expect = [
    '3:1: $.csv(\'string\')'
  ]
  jqkill(row3)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Col1 - should display the correct column value', async (t) => {
  const expect = [
    '1:3: $(\'#test\')'
  ]
  jqkill(col1)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Col2 - should display the correct column value with a chain', async (t) => {
  const expect = [
    '1:3: $(\'#test\').html( "Next Step..." )'
  ]
  jqkill(col2)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Col3 - should display the correct column value with a util method', async (t) => {
  const expect = [
    '1:3: $.csv(\'string\')'
  ]
  jqkill(col3)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Multi1 - should work with multiple jQuery selectors', async (t) => {
  const expect = [
    '1:1: $(\'#test\')',
    '2:1: $(\'#test\')',
    '3:1: $(\'#test\')'
  ]
  jqkill(multi1)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Multi2 - should work with multiple jQuery chains', async (t) => {
  const expect = [
    '1:1: $(\'#test\').html( "Next Step..." )',
    '2:1: $(\'#test\').html( "Next Step..." )',
    '3:1: $(\'#test\').html( "Next Step..." )'
  ]
  jqkill(multi2)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Multi3 - should work with multiple jQuery util methods', async (t) => {
  const expect = [
    '1:1: $.csv(\'string\')',
    '2:1: $.csv(\'string\')',
    '3:1: $.csv(\'string\')'
  ]
  jqkill(multi3)

  t.deepEqual(errorOutput, expect)

  errorOutput = []
  t.end()
})

test('Positions - count ignored variables, chains and separators on one line', (t) => {
  jqkill('$price; $(item).show(); $.get(url)', 'app.js')

  t.deepEqual(errorOutput, [
    'app.js:1:9: $(item).show()',
    'app.js:1:25: $.get(url)'
  ])

  errorOutput = []
  t.end()
})

test('Positions - count line breaks after a dollar and inside calls', (t) => {
  for (const newline of ['\n', '\r\n', '\r']) {
    const call = ['$(', '  item', ')'].join(newline)
    jqkill('$' + newline + '  ' + call + '; $(other)')

    t.deepEqual(errorOutput, [
      '2:3: ' + call,
      '4:4: $(other)'
    ])

    errorOutput = []
  }
  t.end()
})

test('setup', (t) => {
  console.error = consoleError
  t.end()
})
