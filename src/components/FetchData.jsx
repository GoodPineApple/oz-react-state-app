import { useEffect, useState } from "react";
import Loading from "./common/Loading";
import Card from "./common/Card";

export default function FetchData() {
  const [isLoading, setIsLoading] = useState(false);
  const [todo, setTodo] = useState(null);
  const [todoId, setTodoId] = useState(1);

  useEffect(() => {
    async function loadTodo() {
      try {
        setIsLoading(true);
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/todos/${todoId}`,
        );
        const data = await res.json();
        setTodo(data);
      } catch (error) {
        console.error("할일 로딩 중 오류 발생:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadTodo();
  }, [todoId]);

  const handlePreviousTodo = () => {
    if (todoId <= 1) return;
    setTodoId(todoId - 1);
  };

  const handleNextTodo = () => {
    if (todoId >= 200) return;
    setTodoId(todoId + 1);
  };

  return (
    <>
      <h1>할일 목록</h1>
      <p>할일ID : {todoId}</p>
      <div>
        <button onClick={handlePreviousTodo}>이전 할일</button>
        <button onClick={handleNextTodo}>다음 할일</button>
      </div>
      <div>{isLoading ? <LoadingCard /> : <ToDoCard todo={todo} />}</div>
    </>
  );
}

function LoadingCard() {
  return (
    <Card>
      <Loading />
    </Card>
  );
}

function ToDoCard({ todo }) {
  if (!todo) return null;
  return (
    <Card>
      <h3>{todo.title}</h3>
      <p>할일ID : {todo.id}</p>
      <p>사용자ID : {todo.userId}</p>
      <p>{todo.completed ? "완료" : "미완료"}</p>
    </Card>
  );
}
