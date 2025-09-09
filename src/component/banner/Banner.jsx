import React, { useEffect, useState } from 'react'
import axios from '../../helper/axios'
import requests from '../../helper/requests';
import '../../App.css';


const Banner = () => {
    const [movie, setMovie] = useState([]);


    useEffect(() => {


        const fetchdata = async () => {
            const request = await axios.get(requests.fetchNowplaying);

            setMovie(
                request.data.results[
                Math.floor(Math.random() *request.data.results.length-1 )
                ]
            );
            return request;
        };
        fetchdata()
        // 

    }, [])
    console.log(movie);
    function truncate(string, n) {
        return string?.length > n ? string.substr(0, n - 1) + "..." : string;
    }



    return (
        <div className="Banner h-77.5 relative text-white   " style={
            {
                backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie.backdrop_path}")`,
                backgroundSize:"cover",
                backgroundPosition: "center center",
            }
        }
        >
            <div className='banner_content ml-8 pt-20 h-48 '>
                <h1 className='banner_title text-5xl font-extrabold pb-1.5 
                
                '>
                    {movie?.title || movie?.name || movie?.original_title}
                </h1>
                <div className="bannerbox_button mt-4  ">
                    <button
                     className="banner_button cursor-pointer
                      text-[rgba(255,255,255,0.75)] outline-0 border-0 font-bold rounded-[1vw]
                       pl-8 pr-8 mr-4 pt-2 pb-2 
                     hover:bg-[rgba(214,214,214,0.84)]
                     hover:text-black
                     bg-[rgba(51,51,51,0.61)]
                      transition-all duration-200
                       
                      ">
                        Play
                        </button>
                    <button 
                    className="banner_button cursor-pointer
                     text-[rgba(255,255,255,0.75)] outline-0 border-0 font-bold
                      rounded-[1vw] pl-8 pr-8 mr-4 pt-2 pb-2 bg-[rgba(51,51,51,0.61)]
                      hover:bg-[rgba(214,214,214,0.84)]
                     hover:text-black transition-all duration-500
                        ">
                        My list
                        </button>

                </div>
                <h2 
                className='banner_des  w-2xl leading-snug pt-4 text-s max-w-90 h-20'>
                     {truncate(movie?.overview,150)}
                 </h2>

            </div>
            <div className="banner_fadebuttom
            "/>
        </div> 
    )
}

export default Banner
