import React from 'react'
import Navhome from '../component/Navhome'
import Banner from '../component/banner/Banner'
import Row from '../component/row/Row'
import requests from '../helper/requests'


const HomeScreeen = () => {
  return (
    <div >
      {/* nav */}
      <Navhome/>

  
    
      
      <Banner/>

      <Row 
      title="Now Playing"
      fetchUrl={requests.fetchNowplaying}
      isLarge 
      />
       <Row 
      title="Upcoming"
      fetchUrl={requests.fetchUpcoming}
      
      />
       <Row 
      title="Popular "
      fetchUrl={requests.fetchPopular}
      
      />
     <Row 
      title="Top Rated"
      fetchUrl={requests.fetchTopRated}
      
      />
      <Row 
      title="Trending"
      fetchUrl={requests.fetchTvpopular}
      
      />   <Row 
      title="Tv series"
      fetchUrl={requests.fetchTvlist}
      
      />
    </div>
  )
}

export default HomeScreeen
