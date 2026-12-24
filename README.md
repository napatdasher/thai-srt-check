# Thai SRT Check

ตรวจคำบรรยาย SRT ภาษาไทยในเครื่องโดยไม่แก้ไฟล์หรือส่งข้อมูลออก ใช้ Node.js 20 ขึ้นไป ไม่ต้องติดตั้งแพ็กเกจเพิ่ม

เปิด Terminal ในโฟลเดอร์นี้แล้วรัน

    node test.js
    node check.js example.srt

ตัวอย่างจะแจ้งว่า #2 เวลาทับกับช่วงก่อนหน้า ลองแก้เวลาเริ่มช่วงที่สองเป็น 00:00:02,000 แล้วตรวจอีกครั้ง ใช้กับไฟล์จริงโดยเปลี่ยน example.srt เป็นพาธไฟล์ UTF-8 ของคุณ

ตรวจเลขลำดับ เวลา ข้อความว่าง และเครื่องหมายไทยที่หลุดไปต้นบรรทัด เกณฑ์ 2 บรรทัดและ 42 กลุ่มอักขระเป็นคำแนะนำ ปรับได้ใน check.js การนับใช้ Intl.Segmenter ไม่วัดความกว้างบนจอ ไม่ตรวจการสะกด รองรับเวลาแบบ HH:MM:SS,mmm และตัดแท็ก i, b, u แบบไม่มีแอตทริบิวต์ก่อนนับ

Exit codes 0 clean / 1 findings / 2 file or usage error.

Contributions welcome. Please include a minimal synthetic SRT sample, expected output and Node.js version when reporting an issue. Avoid sharing private subtitles.
