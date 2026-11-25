import React from 'react'
import NestoryHero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import NestoryServices from '../components/Services'
import Process from '../components/Process'
import WhyUs from '../components/Whyus'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import OurTeam from '../components/Ourteam'
import FAQ from '../components/Faq'

const Home = () => {
  return (
    <div>
        <NestoryHero/>
        <About/>
        <Projects/>
        <NestoryServices/>
        <Process/>
        <WhyUs/>
        <OurTeam/>
        <FAQ/>
       
    </div>
  )
}

export default Home