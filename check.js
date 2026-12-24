const fs = require('node:fs')
const segments = new Intl.Segmenter('th', {granularity:'grapheme'})
function time(value) {
  const match = /^(\d{2,}):([0-5]\d):([0-5]\d),(\d{3})$/.exec(value)
  if (!match) return NaN
  const [,h,m,s,ms] = match.map(Number)
  return ((h*60+m)*60+s)*1000+ms
}
function check(input) {
  const issues = []
  let previousEnd = 0
  if (!input.trim()) return ['ไฟล์ว่าง']
  input.trim().split(/\r?\n[ \t]*\r?\n(?:[ \t]*\r?\n)*/).forEach((block,i)=>{
    const [id,range='',...lines] = block.split(/\r?\n/)
    const warn = message => issues.push('#'+(i+1)+' '+message)
    if (Number(id)!==i+1) warn('เลขลำดับไม่ต่อเนื่อง')
    const times = range.trim().split(/\s*-->\s*/).map(time)
    const [start,end] = times
    if (times.length!==2 || !times.every(Number.isFinite)) warn('รูปแบบเวลาผิด')
    else if (end<=start) warn('เวลาสิ้นสุดต้องอยู่หลังเวลาเริ่ม')
    else {
      if (start<previousEnd) warn('เวลาทับกับช่วงก่อนหน้า')
      previousEnd = Math.max(previousEnd,end)
    }
    if (!lines.join('').trim()) warn('ไม่มีข้อความ')
    if (lines.length>2) warn('เกิน 2 บรรทัด')
    lines.forEach((line,j)=>{
      const plain = line.replace(/<\/?(?:i|b|u)>/gi,'').trim()
      if (/^[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/.test(plain)) warn('บรรทัด '+(j+1)+' เริ่มด้วยเครื่องหมายไทยที่ขาดพยัญชนะ')
      if ([...segments.segment(plain)].length>42) warn('บรรทัด '+(j+1)+' ยาวเกิน 42 กลุ่มอักขระ')
    })
  })
  return issues
}
module.exports = check
if (require.main===module) {
  try {
    if (!process.argv[2]) throw Error('Usage: node check.js file.srt')
    const issues = check(fs.readFileSync(process.argv[2],'utf8'))
    console.log(issues.join('\n') || 'ไม่พบปัญหา')
    process.exitCode = issues.length ? 1 : 0
  } catch (e) {console.error(e.message); process.exitCode=2}
}
