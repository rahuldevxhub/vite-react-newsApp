import React, { Component } from 'react';
import PropTypes from 'prop-types'


class CardItem extends Component {
  static defaultProps = {
    country:'in',
    pageSize:8,
    category:'general',
    
  }
   static propTypes = {
    country:PropTypes.string,
    pageSize:PropTypes.number,
    category:PropTypes.string,

   }
   
  render() {
    let {title, description,imageUrl,newsUrl,author,date,} = this.props;
    return (
        <div className="my-3">
        <div className="card">
          <img src={!imageUrl?"https://g.foolcdn.com/image/?url=https%3A%2F%2Fg.f…854408%2Fbear-market-1-getty.jpg&w=1200&op=resize":imageUrl} className="card-img-top" alt="card" />
          <div className="card-body">
            <h5 className="card-title">{title}<span class="badge text-bg-secondary"></span></h5>
            <p className="card-text">{description}</p>
             <p class="card-text"><small class="text-body-secondary"> By {!author? "unknown" : author} on {new Date  (date).toGMTString()}</small></p>
            <a href={newsUrl} className="btn btn-sm btn-dark">Read More</a>
          </div>
        </div>
        </div>
      
    );
  }
}

export default CardItem;
