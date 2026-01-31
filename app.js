
           //const heading = React.createElement("h1",{},"Hello World in REACT.js!");
           // const root = ReactDOM.createRoot(document.getElementById("root"));
           // root.render(heading);
//attribute to tags
            //const heading = React.createElement("h1",{id:"Title"},"Hello World!");
          //  const root = ReactDOM.createRoot(document.getElementById("root"));
         //   root.render(heading);

//Props are              attributes+ children 
//  ie..       ("h1",{id:"Title"},"Hello World!");
   const parent= React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},
    [React.createElement("h1",{ key: 1 },"The H1 Tag"),
    React.createElement("h2",{ key: 2 },"The H2 Tag")
    ]
   ));
   const root = ReactDOM.createRoot(document.getElementById("root"));
            root.render(parent);