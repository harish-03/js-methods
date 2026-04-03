import { useEffect, useState } from "react";
import { useGetPostsQuery } from "./multiSlice";

const GetAPIData = () => {
  const [text, setText] = useState("");
  const [debounce, setDebounce] = useState("");
  const { data = [], loading, error } = useGetPostsQuery();
  const header = data.length > 0 ? Object.keys(data[0]) : [];
  const filterData = data?.filter((row) =>
    JSON.stringify(row).toLowerCase().includes(debounce.toLowerCase()),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setDebounce(text);
    }, 500);
    return () => clearInterval(interval);
  }, [text]);
  console.log(header);
  return (
    <div>
      Get Data
      <input
        type="text"
        placeholder="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <table border={1} cellPadding="8px">
        <thead>
          <tr>
            {header.map((head) => (
              <th>{head.toUpperCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filterData.map((row) => (
            <tr key={row.id}>
              {header.map((head) => (
                <td>{row[head]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default GetAPIData;
