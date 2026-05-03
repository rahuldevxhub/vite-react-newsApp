import REACT, { Component } from 'react';
import CardItem from './CardItem';
import Spinner from './Spinner';



export default class Card extends Component {

 
    
    constructor(){
        super();
        console.log('hello world');
        this.state = {
            articles:[],
            loading:false,
            page:1
        }
    }
   async componentDidMount(){
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${import.meta.env.VITE_APP_NEWS_API}&page=1&pageSize=${this.props.pageSize}`;
    this.setState({loading:true})
    let data =  await fetch(url);
    let parsedData =  await data.json();
    console.log(parsedData);
    this.setState({articles:parsedData.articles,totalResults:parsedData.totalResults,
      loading:false

    })
  }

  handlePre=async()=>{
    console.log(' the previous button has been clicked')
    let url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${import.meta.env.VITE_APP_NEWS_API}&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`
    this.setState({loading:true})
    let data = await fetch(url);
    let parsedData = await data.json();
     console.log(parsedData);
     this.setState({
        page:this.state.page -1,
        articles:parsedData.articles,
        loading:false
     })

  }
  
  handleNext=async()=>{
    console.log('the next button has been clicked')
    if (!this.state.page + 1 <= Math.ceil(this.state.totalResults/this.props.pageSize)){
      let url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${import.meta.env.VITE_APP_NEWS_API}&page=${this.state.page +1}&pageSize=${this.props.pageSize}`;

    this.setState({loading:true});
    let data = await fetch(url);
    let parsedData = await data.json();
     this.setState({loading:false})
     this.setState({
        page:this.state.page +1,
        articles:parsedData.articles,
        loading:false
     })
    }
    
    
  }


  render() {
     
    
    return (
      <>
        <div className="container my-3">
          <h1 className="text-center" style={{margin: '35px 0px'}}>Hello World - Top Headlines</h1>
          {this.state.loading && <Spinner/>}
           <div className="row">
            {!this.state.loading && this.state.articles.map((element)=>{
               return <div className="col-md-4" key ={element.url}>
              <CardItem title={element.title} description={element.description} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source}/>
            </div>

            })}

            <div className="container d-flex justify-content-between">
                <button disabled={this.state.page<=1} type="button" className="btn btn-dark" onClick={this.handlePre}> &larr;Previous</button>
                <button disabled ={this.state.page + 1> Math.ceil(this.state.totalResults/ this.props.pageSize)}type="button" className="btn btn-dark"onClick={this.handleNext}>Next&rarr;</button>
            </div>
            

            
          </div>
        </div>
      </>
    );
  }
}
