from database import SessionLocal
from models import Admission, Message, Notice

db = SessionLocal()

if db.query(Notice).count() == 0:
    db.add_all(
        [
            Notice(
                title="Admission Open for 2027",
                body="Admission is open from Play to Class 10. Please apply online or visit the school office.",
                is_published=True,
            ),
            Notice(
                title="Annual Sports Day",
                body="The annual sports day will be held on the school field. All students are requested to participate.",
                is_published=True,
            ),
            Notice(
                title="Guardian Meeting",
                body="A guardian meeting for Class 9 and 10 will be held next Saturday at 10:00 AM.",
                is_published=True,
            ),
        ]
    )
    print("Demo notices added.")
else:
    print("Notices already exist, skipped.")

if db.query(Admission).count() == 0:
    db.add_all(
        [
            Admission(
                student_name="Arif Rahman",
                guardian_name="Abdul Rahman",
                phone="01710000001",
                class_name="Class 6",
                message="We recently moved to Rangpur.",
                status="new",
            ),
            Admission(
                student_name="Nusrat Jahan",
                guardian_name="Shahidul Islam",
                phone="01710000002",
                class_name="Class 9",
                message=None,
                status="seen",
            ),
        ]
    )
    print("Demo admissions added.")
else:
    print("Admissions already exist, skipped.")

if db.query(Message).count() == 0:
    db.add_all(
        [
            Message(
                name="Farhana Akter",
                phone="01710000003",
                email="farhana@example.com",
                message="What documents are needed for Class 1 admission?",
                is_read=False,
            ),
            Message(
                name="Tanvir Ahmed",
                phone="01710000004",
                email=None,
                message="Is there a school bus service?",
                is_read=True,
            ),
        ]
    )
    print("Demo messages added.")
else:
    print("Messages already exist, skipped.")

db.commit()
db.close()
print("Demo data ready.")