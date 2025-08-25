// by salman

import React, { useEffect, useState } from 'react'
import { API_BASE_URL } from '../api/index.js';

const initHeader = {
    headers: {
        "x-tenant-id": "sport",
    }
}
const useApi = (endpoint, config = initHeader) => {
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const refetchData = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}${endpoint}`, config);
            const resData = await res.json()
            if (!res.ok || !resData.success) {
                throw new Error(resData.message || 'Failed to fetch data');
            }
            setData(resData.data || []);
        } catch (err) {
            console.log(`Error fetching data: ${err.message}`);
            setError(err.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        refetchData()
    }, [])
    return { data, loading, error, refetchData }
}

export default useApi;



// src/hooks/use-api.js
// import { useEffect, useState } from 'react';
// import { API_BASE_URL } from '../api/index.js';

// export const useApi = (endpointFn) => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const result = await endpointFn();
//         setData(result);
//       } catch (err) {
//         console.error("API Error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [endpointFn]);

//   return { data, loading };
// };
