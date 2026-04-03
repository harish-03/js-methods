import axios from "axios";
import { useEffect, useState } from "react";

const InfoFetch = () => {
  const [data, setData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [selectChecked, setSelectedChecked] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );
        const res = await response.data;
        setData(res);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const header = data.length > 0 ? Object.keys(data[0]) : [];
  const filterData= data.filter(row => JSON.stringify(row).toLowerCase().includes(searchData.toLowerCase()))

  const filterChecked = (checked,row) => {
    if(checked){
        setSelectedChecked(prev => [...prev,row])
    } else {
        setSelectedChecked(prev => prev.filter(r => r.id !== row.id))
    }
  }

  console.log("data", data);
  return (
    <>
      InfoFetch
      <input
        type="text"
        value={searchData}
        placeholder="Enter..."
        onChange={(e) => setSearchData(e.target.value)}
      />
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>SELECT</th>
            {header.map((head) => (
              <th key={head.id}>{head.toUpperCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filterData.map((row) => (
            <tr key={row.id}>
                <td><input type="checkbox" onChange={(e) => filterChecked(e.target.checked,row)}/></td>
              {header.map((head) => (
                <td>{row[head]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {selectChecked.map((row) => (
        <pre>{JSON.stringify(row,null,2)}</pre>
      ))}
    </>
  );
};
export default InfoFetch;
