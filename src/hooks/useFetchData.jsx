import React, { useState, useEffect } from "react";

const useFetchData = (url,endpointData) => {
  const [apiData, setapiData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!endpointData) {
      setLoading(false);
      return;
    }
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        console.log(response, "res");
        if (!response.ok) {
          throw new Error(`Error occured:${response.status}`);
        }
        const data = await response.json();
        setapiData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [endpointData]);
  return[apiData,error,loading]
};
export default useFetchData;
