import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'

const Home = () => {
    const [data,setData] = useState([])

    const getPokemon = async() => {
        try{
            const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=50`)
            console.log(res.data)
            setData(res.data.results)
        }
        catch(err){
            console.log(err)
        }
    }

    useEffect(()=>{
        getPokemon()
    },[])
  return (
    <div className='grid grid-cols-10 gap-10'>
      {data.map((pokemon)=>{
        const urlArr = pokemon.url.split("/")
        const PokeId = urlArr[urlArr.length-2]
        console.log(urlArr)

        return(
           <div>
             <img
             className='shadow-lg rounded-2xl object-contain' 
             src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${PokeId}.gif`} alt="" />
             <h1>
                {pokemon.name}
             </h1>
           </div>
            
        )
      })}
    </div>
  )
}

export default Home
