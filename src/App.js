import React, { useState } from 'react';

function Header() {
  return (
    <header style={{ margin: "0px" }} className="App-header">
      <h2>Bài thực hành 01:</h2>
    </header>
  );
}

function Work({ job, deleteJob }) {
  return (
    <li>
      {job} <button onClick={deleteJob}>Xóa</button>
    </li>
  );
}

function ColorBox({ color }) {
  return (
    <div
      style={{
        width: '100px',
        height: '100px',
        backgroundColor: color,
        marginTop: '10px',
        border: '1px solid #000'
      }}
    ></div>
  );
}

function Product({ name, price, addBook }) {
  return (
    <div>
      {name} - {price} <button onClick={addBook}>Thêm vào giỏ</button>
    </div>
  );
}

function Post({ text }) {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);
  return (
    <div style={{ border: "1px solid #aaa", margin: "16px 0", padding: "12px", borderRadius: "4px" }}>
      <div style={{ fontSize: "18px", marginBottom: "8px" }}>{text}</div>
      <button onClick={() => setLike(like + 1)} style={{ marginRight: 8 }}>👍 {like}</button>
      <button onClick={() => setDislike(dislike + 1)}>👎 {dislike}</button>
    </div>
  );
}

// ---------- Bài 5: Quiz App ----------
function QuizApp() {
  const questions = [
    {
      text: "ReactJS dùng để làm gì?",
      options: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
      correct: 1
    },
    {
      text: "Hook nào dùng để quản lý state trong Function Component?",
      options: ["useState", "useEffect", "useRef", "useReducer"],
      correct: 0
    },
    {
      text: "Props trong React dùng để?",
      options: ["Quản lý state", "Truyền dữ liệu giữa các component", "Xử lý API", "Định nghĩa CSS"],
      correct: 1
    }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (idx) => {
    if (idx === questions[current].correct) {
      setScore(score + 1);
      alert("✅ Đúng!");
    } else {
      alert("❌ Sai!");
    }

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  return (
    <div>
      <h2>Bài 5: Quiz App</h2>
      {!finished ? (
        <div>
          <p>{questions[current].text}</p>
          {questions[current].options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              style={{ margin: "4px" }}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <h3>Bạn trả lời đúng {score}/{questions.length} câu!</h3>
      )}
    </div>
  );
}
// ------------------------------------

function App() {
  const [job, setJob] = useState('');
  const [jobs, setJobs] = useState([]);
  const addJob = () => {
    if (job.trim()) {
      setJobs([...jobs, job]);
      setJob('');
    }
  };
  const deleteJob = (index) => {
    const newJobs = jobs.filter((_, i) => i !== index);
    setJobs(newJobs);
  };

  const [color, setColor] = useState('');
  const products = [
    { name: 'Sách', price: 10000 },
    { name: 'Bút', price: 5000 },
    { name: 'Vở', price: 7000 },
  ];
  const [book, setBook] = useState([]);
  const addBook = (product) => {
    setBook([...book, product]);
  };
  const total = book.reduce((sum, item) => sum + item.price, 0);
  const posts = [
    "Học ReactJS có khó không?",
    "Props và State là gì?",
    "Lập trình web có vui không?"
  ];

  return (
    <div className="App" style={{ margin: "20px" }}>
      <Header />

      <strong>Bài 1: To-do List:</strong>
      <br />
      <input
        value={job}
        onChange={e => setJob(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={addJob}>Thêm</button>
      <ul>
        {jobs.map((item, idx) => (
          <Work key={idx} job={item} deleteJob={() => deleteJob(idx)} />
        ))}
      </ul>
      <br />

      <h2>Bài 2: Color Picker</h2>
      <button onClick={() => setColor('red')}>Đỏ</button>
      <button onClick={() => setColor('blue')}>Xanh</button>
      <button onClick={() => setColor('yellow')}>Vàng</button>
      <ColorBox color={color} />
      <br />

      <h2>Bài 3: Shopping Cart</h2>
      <div>
        <h3>Sản phẩm:</h3>
        {products.map((product, idx) => (
          <Product key={idx} name={product.name} price={product.price} addBook={() => addBook(product)} />
        ))}
      </div>
      <div>
        <h3>Giỏ hàng:</h3>
        <ul>
          {book.map((item, idx) => (
            <li key={idx}>{item.name} - {item.price}</li>
          ))}
        </ul>
        <strong>Tổng tiền: {total} VND</strong>
      </div>
      <br />

      <h2>Bài 4: Post List with Like/Dislike</h2>
      {posts.map((text, idx) => (
        <Post key={idx} text={text} />
      ))}

      <br />
      <QuizApp />
    </div>
  );
}

export default App;
