import React from 'react';
import { Component } from 'react';
import './Home.css';
const sections = [
    {
      title: "Brainstorming",
      description: "Brainstorming brings team members' diverse experience into play.",
      comments: 12,
      files: 0
    },
    {
      title: "Research",
      description: "Research helps gather information and insights for the project.",
      comments: 8,
      files: 3
    },
    {
      title: "Wireframing",
      description: "Wireframing creates the basic structure of the application.",
      comments: 5,
      files: 2
    }
  ];

class Home extends Component {
  // Sample data for the board sections
  
 
 renderOnProgress = ()=>(
  <>
    <h1>On Progress</h1>
      <div className="sections-container">
        {sections.map((section, index) => (
          <div key={index} className="section">
            <div className="priority-label">Low</div>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
            <div className="metrics">
              <div className="metric">
                <input type="checkbox" readOnly />
                <span>{section.comments} comments</span>
              </div>
              <div className="metric">
                <input type="checkbox" readOnly />
                <span>{section.files} files</span>
              </div>
            </div>
          </div>
        ))}
      </div>
  
  </>
 )
 renderDone = ()=>(
  <>
    <h1>On Progress</h1>
      <div className="sections-container">
        {sections.map((section, index) => (
          <div key={index} className="section">
            <div className="priority-label">Low</div>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
            <div className="metrics">
              <div className="metric">
                <input type="checkbox" readOnly />
                <span>{section.comments} comments</span>
              </div>
              <div className="metric">
                <input type="checkbox" readOnly />
                <span>{section.files} files</span>
              </div>
            </div>
          </div>
        ))}
      </div>
  
  </>
 )
 renderPending = ()=>(
  <>
    <h1>On Progress</h1>
      <div className="sections-container">
        {sections.map((section, index) => (
          <div key={index} className="section">
            <div className="priority-label">Low</div>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
            <div className="metrics">
              <div className="metric">
                <input type="checkbox" readOnly />
                <span>{section.comments} comments</span>
              </div>
              <div className="metric">
                <input type="checkbox" readOnly />
                <span>{section.files} files</span>
              </div>
            </div>
          </div>
        ))}
      </div>
  
  </>
 )

 render(){
  return (
    <div className="progress-board">
      {this.renderDone()}
      {this.renderOnProgress()}
      {this.renderPending()}
    </div>
  );
 }
};

export default Home;