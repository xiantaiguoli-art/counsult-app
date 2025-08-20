import { useState, useEffect } from "react";

const avatars = ["😀", "😎", "🦊", "🐱", "🐶", "🐼", "🐧", "🐸", "🐯", "🦄"];
const tags = ["恋愛", "仕事", "人間関係", "健康", "その他"];

function App() {
  const [input, setInput] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);
  const [selectedTag, setSelectedTag] = useState(tags[0]);
  const [filterTag, setFilterTag] = useState("すべて");
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("posts");
    return saved ? JSON.parse(saved) : [];
  });
  const [commentInputs, setCommentInputs] = useState({});
  const [openComments, setOpenComments] = useState({});
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    const newPost = {
      text: input,
      likes: 0,
      id: Date.now(),
      avatar: selectedAvatar,
      date: new Date().toLocaleString(),
      comments: [],
      tag: selectedTag,
    };
    setPosts([newPost, ...posts]);
    setInput("");
  };

  const handleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  const handleLike = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const handleAddComment = (postId) => {
    const text = commentInputs[postId];
    if (!text || text.trim() === "") return;
    const newComment = {
      id: Date.now(),
      text,
      date: new Date().toLocaleString(),
    };
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
    setCommentInputs({ ...commentInputs, [postId]: "" });
  };

  const handleDeleteComment = (postId, commentId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.filter((c) => c.id !== commentId),
            }
          : post
      )
    );
  };

  const toggleComments = (postId) => {
    setOpenComments({ ...openComments, [postId]: !openComments[postId] });
  };

  const topPosts = [...posts]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3);

  // タグでフィルタリング
  const filteredPosts =
    filterTag === "すべて"
      ? posts
      : posts.filter((p) => p.tag === filterTag);

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        background: "#f0f2f5",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333" }}>匿名相談アプリ</h1>
      <p style={{ textAlign: "center", color: "#666" }}>
        ここにあなたの相談を投稿できます。
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
          maxWidth: "1000px",
          margin: "20px auto",
        }}
      >
        {/* 左側：メイン投稿エリア */}
        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          {/* 投稿フォーム */}
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              marginBottom: "20px",
            }}
          >
            {/* アイコン選択 */}
            <div>
              <label style={{ fontWeight: "bold", marginBottom: "5px", display: "block" }}>
                アイコンを選んでください：
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {avatars.map((avatar, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => setSelectedAvatar(avatar)}
                    style={{
                      fontSize: "24px",
                      padding: "8px 12px",
                      borderRadius: "8px",
                      border:
                        selectedAvatar === avatar
                          ? "2px solid #4CAF50"
                          : "1px solid #ccc",
                      background: selectedAvatar === avatar ? "#eaffea" : "#fff",
                      cursor: "pointer",
                    }}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>

            {/* タグ選択 */}
            <div>
              <label style={{ fontWeight: "bold", marginBottom: "5px", display: "block" }}>
                タグを選んでください：
              </label>
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              >
                {tags.map((tag, i) => (
                  <option key={i} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="相談内容を入力してください"
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <button
              type="submit"
              style={{
                padding: "12px 20px",
                background: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              投稿
            </button>
          </form>

          {/* タグフィルター */}
          <div style={{ marginBottom: "20px" }}>
            <strong>タグで絞り込み：</strong>
            <button
              onClick={() => setFilterTag("すべて")}
              style={{
                margin: "5px",
                padding: "6px 12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                background: filterTag === "すべて" ? "#4CAF50" : "#fff",
                color: filterTag === "すべて" ? "white" : "#333",
                cursor: "pointer",
              }}
            >
              すべて
            </button>
            {tags.map((tag, i) => (
              <button
                key={i}
                onClick={() => setFilterTag(tag)}
                style={{
                  margin: "5px",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  background: filterTag === tag ? "#4CAF50" : "#fff",
                  color: filterTag === tag ? "white" : "#333",
                  cursor: "pointer",
                }}
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* 投稿一覧 */}
          <h2 style={{ color: "#444" }}>みんなの相談</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {filteredPosts.slice(0, visibleCount).map((post) => (
              <li
                key={post.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "15px",
                  marginBottom: "15px",
                  background: "#fafafa",
                }}
              >
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <div style={{ fontSize: "30px" }}>{post.avatar}</div>
                  <div>
                    <p style={{ margin: "0 0 5px 0", fontSize: "16px", color: "#333" }}>
                      {post.text}
                    </p>
                    <small style={{ color: "#777" }}>{post.date}</small>
                    <div style={{ marginTop: "4px" }}>
                      <span
                        style={{
                          fontSize: "12px",
                          padding: "3px 8px",
                          background: "#eee",
                          borderRadius: "6px",
                        }}
                      >
                        #{post.tag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* ボタン群 */}
                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                  <button
                    onClick={() => handleLike(post.id)}
                    style={{
                      background: "#008CBA",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    👍 共感 ({post.likes})
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    style={{
                      background: "#f44336",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    🗑 削除
                  </button>
                  <button
                    onClick={() => toggleComments(post.id)}
                    style={{
                      background: "#555",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    {openComments[post.id]
                      ? "🔽 コメントを隠す"
                      : `💬 コメント (${post.comments.length})`}
                  </button>
                </div>

                {/* コメント欄 */}
                {openComments[post.id] && (
                  <div style={{ marginTop: "10px", paddingLeft: "40px" }}>
                    {post.comments.map((comment) => (
                      <div
                        key={comment.id}
                        style={{
                          borderBottom: "1px solid #eee",
                          padding: "6px 0",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <div>
                          <p style={{ margin: "0", fontSize: "14px", color: "#333" }}>
                            {comment.text}
                          </p>
                          <small style={{ color: "#777" }}>{comment.date}</small>
                        </div>
                        <button
                          onClick={() => handleDeleteComment(post.id, comment.id)}
                          style={{
                            background: "transparent",
                            border: "none",
                            color: "#f44336",
                            cursor: "pointer",
                          }}
                        >
                          🗑
                        </button>
                      </div>
                    ))}
                    <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
                      <input
                        type="text"
                        value={commentInputs[post.id] || ""}
                        onChange={(e) =>
                          setCommentInputs({
                            ...commentInputs,
                            [post.id]: e.target.value,
                          })
                        }
                        placeholder="コメントを入力"
                        style={{
                          flex: 1,
                          padding: "8px",
                          borderRadius: "6px",
                          border: "1px solid #ccc",
                        }}
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        style={{
                          padding: "8px 12px",
                          background: "#4CAF50",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                        }}
                      >
                        送信
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {visibleCount < filteredPosts.length && (
            <button
              onClick={() => setVisibleCount(visibleCount + 5)}
              style={{
                display: "block",
                margin: "10px auto",
                padding: "10px 20px",
                background: "#eee",
                border: "1px solid #ccc",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              もっと見る ▼
            </button>
          )}
        </div>

        {/* 右側：人気ランキング */}
        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ color: "#444", textAlign: "center" }}>🏆 人気ランキング</h2>
          {topPosts.length === 0 ? (
            <p style={{ textAlign: "center", color: "#777" }}>まだ投稿がありません</p>
          ) : (
            <ol style={{ paddingLeft: "20px" }}>
              {topPosts.map((post, index) => (
                <li
                  key={post.id}
                  style={{
                    marginBottom: "15px",
                    padding: "10px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <span style={{ fontSize: "20px", marginRight: "8px" }}>
                    {["🥇", "🥈", "🥉"][index]}
                  </span>
                  <span style={{ fontSize: "18px" }}>{post.avatar}</span>{" "}
                  <span style={{ color: "#333" }}>{post.text}</span>
                  <div style={{ fontSize: "12px", color: "#777" }}>
                    👍 {post.likes} / {post.date}
                  </div>
                  <div style={{ marginTop: "4px" }}>
                    <span
                      style={{
                        fontSize: "12px",
                        padding: "3px 8px",
                        background: "#eee",
                        borderRadius: "6px",
                      }}
                    >
                      #{post.tag}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
