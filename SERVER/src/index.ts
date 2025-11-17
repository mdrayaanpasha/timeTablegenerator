import express from "express";
import type { Request, Response } from "express";

const app = express();
const port = 3000;

app.get("/", (req: Request, res: Response) => {

    /*
    CREATE FICTIONAL SLOTHS.
    AND SCHEDULE OF TEACHERS AND CLASSES
    */

    const class1Data = [
        // Monday
        { Class: "Math", Day: "Monday", Time: "9-10", Teacher: "Teacher A" },
        { Class: "Science", Day: "Monday", Time: "10-11", Teacher: "Teacher B" },
        { Class: "English", Day: "Monday", Time: "11-12", Teacher: "Teacher C" },

        // Tuesday
        { Class: "Physics", Day: "Tuesday", Time: "9-10", Teacher: "Teacher D" },
        { Class: "Chemistry", Day: "Tuesday", Time: "10-11", Teacher: "Teacher E" },
        { Class: "History", Day: "Tuesday", Time: "11-12", Teacher: "Teacher A" },

        // Wednesday
        { Class: "Biology", Day: "Wednesday", Time: "9-10", Teacher: "Teacher B" },
        { Class: "Art", Day: "Wednesday", Time: "10-11", Teacher: "Teacher C" },
        { Class: "Music", Day: "Wednesday", Time: "11-12", Teacher: "Teacher D" },

        // Thursday
        { Class: "Geography", Day: "Thursday", Time: "9-10", Teacher: "Teacher E" },
        { Class: "PE", Day: "Thursday", Time: "10-11", Teacher: "Teacher A" },
        { Class: "Computer Science", Day: "Thursday", Time: "11-12", Teacher: "Teacher B" },

        // Friday
        { Class: "Economics", Day: "Friday", Time: "9-10", Teacher: "Teacher C" },
        { Class: "Civics", Day: "Friday", Time: "10-11", Teacher: "Teacher D" },
        { Class: "Literature", Day: "Friday", Time: "11-12", Teacher: "Teacher E" },

        // Saturday
        { Class: "Art Studio", Day: "Saturday", Time: "9-10", Teacher: "Teacher A" },
        { Class: "Drama", Day: "Saturday", Time: "10-11", Teacher: "Teacher B" },
        { Class: "Sports", Day: "Saturday", Time: "11-12", Teacher: "Teacher C" }
    ];

    const class2Data = [
        // Monday
        { Class: "Robotics", Day: "Monday", Time: "9-10", Teacher: "Teacher D" },
        { Class: "World History", Day: "Monday", Time: "10-11", Teacher: "Teacher E" },
        { Class: "Creative Writing", Day: "Monday", Time: "11-12", Teacher: "Teacher A" },

        // Tuesday
        { Class: "Algebra", Day: "Tuesday", Time: "9-10", Teacher: "Teacher B" },
        { Class: "Environmental Science", Day: "Tuesday", Time: "10-11", Teacher: "Teacher C" },
        { Class: "Philosophy", Day: "Tuesday", Time: "11-12", Teacher: "Teacher D" },

        // Wednesday
        { Class: "Graphic Design", Day: "Wednesday", Time: "9-10", Teacher: "Teacher E" },
        { Class: "Sociology", Day: "Wednesday", Time: "10-11", Teacher: "Teacher A" },
        { Class: "Public Speaking", Day: "Wednesday", Time: "11-12", Teacher: "Teacher B" },

        // Thursday
        { Class: "Statistics", Day: "Thursday", Time: "9-10", Teacher: "Teacher C" },
        { Class: "Health", Day: "Thursday", Time: "10-11", Teacher: "Teacher D" },
        { Class: "Programming", Day: "Thursday", Time: "11-12", Teacher: "Teacher E" },

        // Friday
        { Class: "Business Studies", Day: "Friday", Time: "9-10", Teacher: "Teacher A" },
        { Class: "Psychology", Day: "Friday", Time: "10-11", Teacher: "Teacher B" },
        { Class: "Film Studies", Day: "Friday", Time: "11-12", Teacher: "Teacher C" },

        // Saturday
        { Class: "Photography", Day: "Saturday", Time: "9-10", Teacher: "Teacher D" },
        { Class: "Dance", Day: "Saturday", Time: "10-11", Teacher: "Teacher E" },
        { Class: "Outdoor Training", Day: "Saturday", Time: "11-12", Teacher: "Teacher A" }
    ];

    const teacherSchedule = {
        "Teacher A": [
            { Day: "Tuesday", Time: "11-12" },
            { Day: "Thursday", Time: "10-11" },
            { Day: "Saturday", Time: "9-10" },
            { Day: "Monday", Time: "11-12" },
            { Day: "Wednesday", Time: "10-11" },
            { Day: "Friday", Time: "9-10" },
            { Day: "Saturday", Time: "11-12" }
        ],

        "Teacher B": [
            { Day: "Monday", Time: "10-11" },
            { Day: "Wednesday", Time: "9-10" },
            { Day: "Thursday", Time: "11-12" },
            { Day: "Saturday", Time: "10-11" },
            { Day: "Tuesday", Time: "9-10" },
            { Day: "Wednesday", Time: "11-12" },
            { Day: "Friday", Time: "10-11" }
        ],

        "Teacher C": [
            { Day: "Monday", Time: "11-12" },
            { Day: "Wednesday", Time: "10-11" },
            { Day: "Friday", Time: "9-10" },
            { Day: "Saturday", Time: "11-12" },
            { Day: "Tuesday", Time: "10-11" },
            { Day: "Thursday", Time: "9-10" },
            { Day: "Friday", Time: "11-12" }
        ],

        "Teacher D": [
            { Day: "Tuesday", Time: "9-10" },
            { Day: "Wednesday", Time: "11-12" },
            { Day: "Friday", Time: "10-11" },
            { Day: "Monday", Time: "9-10" },
            { Day: "Tuesday", Time: "11-12" },
            { Day: "Thursday", Time: "10-11" },
            { Day: "Saturday", Time: "9-10" }
        ],

        "Teacher E": [
            { Day: "Tuesday", Time: "10-11" },
            { Day: "Thursday", Time: "9-10" },
            { Day: "Friday", Time: "11-12" },
            { Day: "Monday", Time: "10-11" },
            { Day: "Wednesday", Time: "9-10" },
            { Day: "Thursday", Time: "11-12" },
            { Day: "Saturday", Time: "10-11" }
        ]
    };


    const class3AvailableIntervals = [
        { Day: "Monday", Time: "9-10" },
        { Day: "Monday", Time: "10-11" },
        { Day: "Monday", Time: "11-12" },

        { Day: "Tuesday", Time: "9-10" },
        { Day: "Tuesday", Time: "10-11" },
        { Day: "Tuesday", Time: "11-12" },

        { Day: "Wednesday", Time: "9-10" },
        { Day: "Wednesday", Time: "10-11" },
        { Day: "Wednesday", Time: "11-12" },

        { Day: "Thursday", Time: "9-10" },
        { Day: "Thursday", Time: "10-11" },
        { Day: "Thursday", Time: "11-12" },

        { Day: "Friday", Time: "9-10" },
        { Day: "Friday", Time: "10-11" },
        { Day: "Friday", Time: "11-12" },

        { Day: "Saturday", Time: "9-10" },
        { Day: "Saturday", Time: "10-11" },
        { Day: "Saturday", Time: "11-12" }
    ];

    const class3Teachers = [
        {
            "Subject":"AI",
            "Teacher":"Teacher A"
        },
        {
            "Subject":"Tech",
            "Teacher":"Teacher B"
        },
        {
            "Subject":"SomethingFun 101",
            "Teacher":"Teacher C"
        },
        {
            "Subject":"SomethingFun 201",
            "Teacher":"Teacher D"
        }
    ]

    const class3ReqFrequency = {
        "AI":4,
        "Tech":4,
        "SomethingFun 101":4,
        "SomethingFun 201":4
    }

    const class3Schedule = [

    ]

    // iterate over sloths.
  class3AvailableIntervals.map(interval => {
    const currDay = interval.Day;
    const currTime = interval.Time;

    // find all classes that still need hours
    const availableClasses = Object.entries(class3ReqFrequency)
        .filter(([cls, freq]) => freq > 0)
        .map(([cls]) => cls);

    if (availableClasses.length === 0) {
        return; // nothing left to schedule
    }

    let attempts = 0;
    const maxAttempts = 20; // prevents infinite loop

    while (attempts < maxAttempts) {
        attempts++;

        // pick a random class from remaining
        const className = availableClasses[Math.floor(Math.random() * availableClasses.length)];
        const teacherEntry = class3Teachers.find(t => t.Subject === className);
        const teacherName = teacherEntry.Teacher;

        // check if teacher is free
        const busy = teacherSchedule[teacherName].some(slot =>
            slot.Day === currDay && slot.Time === currTime
        );

        if (!busy) {
            // schedule it
            class3Schedule.push({
                Class: className,
                Day: currDay,
                Time: currTime,
                Teacher: teacherName
            });

            // mark teacher as busy
            teacherSchedule[teacherName].push({ Day: currDay, Time: currTime });

            // reduce frequency
            class3ReqFrequency[className]--;

            return;
        }
    }

});







  res.json(
    {"TIMETABLE":class3Schedule}
  );
});



app.listen(port, () => {
  console.log(`Listening on ${port}`);
});
