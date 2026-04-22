import React, { useState } from 'react'
import { Example } from './components/Load'


class App extends React.Component {
       state={data:[]}


      //  componentDidUpdate(){
      //   console.log("updating....")
      //  }


      //  shouldComponentUpdate(){
      //   return true
      //  }
      //  constructor(){               
      //   super()
      //   this.state={count:10}
      //  }

        
       

       products=()=>{
        fetch('https://dummyjson.com/recipes')
       .then(res => res.json())
       .then((jsondata)=>{
         console.log(jsondata.recipes)
         this.setState({data:jsondata.recipes})
       })
       }
       componentDidMount(){
        this.products()
       }
       render(){
  return (
    <>
      {/* <Example/> */}
      {/* {true?"Hello":"Hii"} */}
      
      {this.state.data?
      (<>{this.state.data.map((e)=>(<img style={{width:"200px",height:"200px"}}src={e.image}/>))}</>)
      :(<Example/>)}
      
    </>
       
  )
 }
 }


export default App
