// reminder.js — test version: checks every 5 seconds, triggers after 10 seconds
setInterval(() => {
    let roomStatus = JSON.parse(localStorage.getItem("roomStatus") || "{}");
    const now = Date.now();
    const reminderTime = 10 * 1000; // 10 seconds for testing

    Object.keys(roomStatus).forEach(key => {
        const room = roomStatus[key];
        if (room.status === "occupied" && room.startTime && now - room.startTime >= reminderTime) {
            const confirmEnd = confirm(`⏰ Class in ${key} has been ongoing for 10 seconds.\nIs the class over?`);
            if (confirmEnd) {
                roomStatus[key] = { status: "empty" };
                localStorage.setItem("roomStatus", JSON.stringify(roomStatus));
                location.reload(); // refresh UI
            } else {
                // reset timer to prevent repeated alerts every check
                roomStatus[key].startTime = now;
                localStorage.setItem("roomStatus", JSON.stringify(roomStatus));
            }
        }
    });
}, 5000); // check every 5 seconds
