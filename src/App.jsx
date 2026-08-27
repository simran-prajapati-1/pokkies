// import axios from "axios";
// import { useEffect, useState } from "react";

// const Home = () => {
//   const [data, setData] = useState([]);

//   const getData = async () => {
//     try {
//       const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=50`)
//       console.log(res.data)
//       setData(res.data.results);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     getData();
//   }, []);

//   return (
//     // <div>
//     //   <div className="grid grid-cols-10 gap-5">
//     //     {data.map((item, index) => {
//           //
//     //     }
//     //     )}
//     //   </div>
//     // </div>
//     <div>
//       {data.map((pokemon)=>{
//         const urlArr = pokemon.url.split("/")
//         console.log(urlArr)
//         const PokeId = urlArr[urlArr.length-2]
//         return(
//           <div>
//             <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${PokeId}.gif`} alt="" />
//           </div>
//         )
//       })}
//     </div>
//   )
// };

// export default Home;


import React from 'react'
import Home from "./pages/Home";
import { createBrowserRouter,RouterProvider } from 'react-router'

const App = () => {
  const routes = createBrowserRouter([
    {
      path:"/",
      element:<Home/>
    }
  ])
  return(
   < RouterProvider router = {routes} />
  );
};

export default App