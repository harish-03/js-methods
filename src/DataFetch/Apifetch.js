import { useEffect, useRef, useState } from "react";
import useFetchData from "../hooks/useFetchData";

function Apifetch() {
  const [searchEndpoint, setSearchEndpoint] = useState("");
  const [searchText,setSearchText] = useState("");
  const [selectedRows, setSelectedRows] = useState([]);
  const [endpointData, setEndPointData] = useState("");
  const [apiData, error, loading] = useFetchData(
    `https://jsonplaceholder.typicode.com/${endpointData}`,
    endpointData,
  );

  const refData = useRef(null);

  const handleClick = () => {
    setEndPointData(searchEndpoint);
    setSearchEndpoint("");
    setSearchText("");
    setSelectedRows([])
  };

  if (loading) return <h2>data is loading...</h2>;
  if (error) return <h2>{error}</h2>;

  const dataRows = Array.isArray(apiData) ? apiData : apiData && typeof apiData === "object" ? [apiData] : [];
  const header = dataRows.length > 0 ? Object.keys(dataRows[0]) : [];

  const handleInput = (e,type) => {
    if(type === "input"){
      setSearchEndpoint(e.target.value)
    } else {
      setSearchText(e.target.checked)
    }
  }

  const renderCell = (value) => {
    if (typeof value === "boolean") return value.toString();
    if (typeof value === "object" && value !== null) {
      return Object.entries(value).map(([k, v]) => (
        <div key={k}>
          <strong>{k} : </strong>
          {typeof v === "object" && v !== null ? JSON.stringify(v) : v}
        </div>
      ));
    }
    return value;
  };

  const filteredData = dataRows.filter((row) =>
    JSON.stringify(row).toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleCheckBox = (row,checked) => {
    if(checked){
      setSelectedRows(prev => [...prev,row])
    } else {
      setSelectedRows(prev => prev.filter(r => r.id !== row.id))
    }
  }

  return (
    <div>
      <h1>Person datas</h1>
      <div
        style={{
          textAlign: "left",
          justifyContent: "space-evenly",
          display: "flex",
        }}
      >
        <input
          ref={refData}
          value={searchEndpoint}
          placeholder="Enter Endpoint"
          onChange={() => handleInput("input")}
        />
        <button onClick={handleClick}>Click to Fetch</button>
        <input
          ref={refData}
          value={searchText}
          placeholder="Search...."
          onChange={() =>handleInput("checkbox")}
        />
      </div>
      <br></br>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>SELECT</th>
            {header.map((head) => (
              <th key={head}>{head.toUpperCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.map((val, idx) => (
            <tr key={val && val.id ? val.id : idx}>
              <td><input type="checkbox" onChange={(e) => handleCheckBox(val,e.target.checked)}/></td>
              {header.map((head) => (
                <td key={head}>{renderCell(val[head])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {selectedRows.map(row => (
        <pre>{JSON.stringify(row,null,1)}</pre>
      ))}
    </div>
  );
}

export default Apifetch;
