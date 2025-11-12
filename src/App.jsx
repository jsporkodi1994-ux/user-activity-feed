import React, { useState } from "react";
import "./App.css";

// 🔹 Sample Activity Data
const activitiesData = [
  {
    id: 1,
    type: "post",
    user: "Alice",
    content: "Just launched my new portfolio website!",
    timestamp: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
  },
  {
    id: 2,
    type: "comment",
    user: "Bob",
    comment: "Looks awesome, congrats!",
    onPost: "Alice's portfolio post",
    timestamp: Date.now() - 1000 * 60 * 60 * 26, // 26 hours ago
  },
  {
    id: 3,
    type: "like",
    user: "Charlie",
    postName: "React Hooks Guide",
    timestamp: Date.now() - 1000 * 60 * 30, // 30 minutes ago
  },
  {
    id: 4,
    type: "follow",
    user: "Diana",
    follows: "Alice",
    timestamp: Date.now() - 1000 * 60 * 60 * 10, // 10 hours ago
  },
  {
    id: 5,
    type: "unknown",
    user: "Eve",
    timestamp: Date.now() - 1000 * 60 * 60 * 5, // 5 hours ago
  },
];

// 🔹 Subcomponents for specific activity types
const PostSnippet = ({ activity }) => (
  <div className="post-snippet">
    <h3>{activity.user} made a new post 📢</h3>
    <p>{activity.content}</p>
  </div>
);

const CommentSnippet = ({ activity }) => (
  <div className="comment-snippet">
    <p>
      💬 <strong>{activity.user}</strong> commented on{" "}
      <em>{activity.onPost}</em>:
    </p>
    <blockquote>"{activity.comment}"</blockquote>
  </div>
);

// 🔹 Activity Item Component (Conditional Rendering)
const ActivityItem = ({ activity }) => {
  if (!activity) return null;

  if (activity.type === "post") return <PostSnippet activity={activity} />;
  else if (activity.type === "comment") return <CommentSnippet activity={activity} />;
  else if (activity.type === "like")
    return (
      <p className="activity-text">
        ❤️ <strong>{activity.user}</strong> liked <em>{activity.postName}</em>
      </p>
    );
  else if (activity.type === "follow")
    return (
      <p className="activity-text">
        👥 <strong>{activity.user}</strong> started following{" "}
        <strong>{activity.follows}</strong>
      </p>
    );
  else return <p className="activity-text">⚠️ Unknown activity type.</p>;
};

// 🔹 Activity Feed Component (List + Filter)
const ActivityFeed = ({ activities, showRecentOnly }) => {
  const oneDay = 24 * 60 * 60 * 1000;
  const filtered = showRecentOnly
    ? activities.filter((act) => Date.now() - act.timestamp < oneDay)
    : activities;

  return (
    <div className="activity-feed">
      {filtered.length === 0 ? (
        <p className="empty-msg">No recent activities!</p>
      ) : (
        filtered.map((activity) => (
          <div key={activity.id} className="activity-item">
            <ActivityItem activity={activity} />
            <span className="timestamp">
              {Math.round((Date.now() - activity.timestamp) / 3600000)}h ago
            </span>
          </div>
        ))
      )}
    </div>
  );
};

// 🔹 Main App Component
const App = () => {
  const [showRecentOnly, setShowRecentOnly] = useState(false);

  return (
    <div className="app-container">
      <h1>📰 User Activity Feed</h1>

      <button
        className="toggle-btn"
        onClick={() => setShowRecentOnly(!showRecentOnly)}
      >
        {showRecentOnly ? "Show All Activities" : "Show Recent (24h)"}
      </button>

      <ActivityFeed activities={activitiesData} showRecentOnly={showRecentOnly} />
    </div>
  );
};

export default App;
