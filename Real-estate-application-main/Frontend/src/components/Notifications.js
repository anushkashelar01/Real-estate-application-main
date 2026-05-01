import React, { useEffect, useState } from "react";
import { getNotifications, markAsRead } from "../services/api";

function Notifications({ userId }) {

  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await getNotifications(userId);
      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleRead = async (id) => {
    await markAsRead(id);
    fetchNotifications();
  };

  return (
    <div>
      <h3>🔔 Notifications</h3>

      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        notifications.map((n) => (
          <div key={n.id} style={{ marginBottom: "10px" }}>
            <b>{n.title}</b>
            <p>{n.message}</p>

            {!n.read && (
              <button onClick={() => handleRead(n.id)}>
                Mark as Read
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;