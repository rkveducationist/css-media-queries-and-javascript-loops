const questions = [

/* =========================
MCQ - CSS OPACITY
========================= */

{
type:"mcq",
question:"Which CSS property controls transparency?",
options:["opacity","visibility","display","transparent"],
answer:"opacity",
hint:"0 to 1"
},

{
type:"mcq",
question:"Opacity value 0 means?",
options:[
"Fully transparent",
"Fully visible",
"Half visible",
"Hidden element"
],
answer:"Fully transparent",
hint:"Invisible"
},

{
type:"mcq",
question:"Opacity value 1 means?",
options:[
"Fully visible",
"Fully hidden",
"Blurred",
"Transparent"
],
answer:"Fully visible",
hint:"Default visibility"
},

/* =========================
MCQ - FLEXBOX
========================= */

{
type:"mcq",
question:"Which display value activates Flexbox?",
options:[
"flex",
"grid",
"block",
"inline"
],
answer:"flex",
hint:"display:flex"
},

{
type:"mcq",
question:"Which property aligns items horizontally?",
options:[
"justify-content",
"align-items",
"flex-wrap",
"gap"
],
answer:"justify-content",
hint:"Main axis"
},

{
type:"mcq",
question:"Which property aligns items vertically?",
options:[
"align-items",
"justify-content",
"flex-direction",
"display"
],
answer:"align-items",
hint:"Cross axis"
},

{
type:"mcq",
question:"Which property changes flex direction?",
options:[
"flex-direction",
"justify-content",
"align-items",
"gap"
],
answer:"flex-direction",
hint:"row or column"
},

/* =========================
MCQ - GRID LAYOUT
========================= */

{
type:"mcq",
question:"Which display value activates Grid?",
options:[
"grid",
"flex",
"block",
"inline-grid"
],
answer:"grid",
hint:"display:grid"
},

{
type:"mcq",
question:"Which property defines grid columns?",
options:[
"grid-template-columns",
"grid-columns",
"grid-layout",
"columns"
],
answer:"grid-template-columns",
hint:"Column sizes"
},

{
type:"mcq",
question:"Which property defines spacing in Grid?",
options:[
"gap",
"padding",
"margin",
"space"
],
answer:"gap",
hint:"Space between items"
},

/* =========================
MCQ - RESPONSIVE DESIGN
========================= */

{
type:"mcq",
question:"Which feature makes website responsive?",
options:[
"Media Queries",
"Flexbox",
"Animation",
"Opacity"
],
answer:"Media Queries",
hint:"Different screen sizes"
},

{
type:"mcq",
question:"Which keyword is used in media query?",
options:[
"@media",
"@query",
"@responsive",
"@screen"
],
answer:"@media",
hint:"Responsive CSS"
},

{
type:"mcq",
question:"Which device width is commonly targeted for mobile?",
options:[
"max-width",
"min-height",
"opacity",
"z-index"
],
answer:"max-width",
hint:"Mobile screens"
},

/* =========================
MCQ - JAVASCRIPT INTRO
========================= */

{
type:"mcq",
question:"JavaScript is mainly used for?",
options:[
"Website interactivity",
"Database",
"Compiler",
"OS"
],
answer:"Website interactivity",
hint:"Dynamic webpages"
},

{
type:"mcq",
question:"Which tag is used for JavaScript?",
options:[
"<script>",
"<js>",
"<javascript>",
"<code>"
],
answer:"<script>",
hint:"HTML integration"
},

{
type:"mcq",
question:"Which method prints output in console?",
options:[
"console.log()",
"print()",
"echo()",
"document.write()"
],
answer:"console.log()",
hint:"Browser console"
},

/* =========================
MCQ - VARIABLES & DATA TYPES
========================= */

{
type:"mcq",
question:"Which keyword declares variable in JavaScript?",
options:[
"let",
"var",
"const",
"All"
],
answer:"All",
hint:"Variable declaration"
},

{
type:"mcq",
question:"Which datatype stores text?",
options:[
"string",
"number",
"boolean",
"undefined"
],
answer:"string",
hint:"Text values"
},

{
type:"mcq",
question:"Which datatype stores true/false?",
options:[
"boolean",
"string",
"number",
"null"
],
answer:"boolean",
hint:"Logical values"
},

{
type:"mcq",
question:"Which keyword creates constant variable?",
options:[
"const",
"let",
"var",
"static"
],
answer:"const",
hint:"Cannot reassign"
},

/* =========================
MCQ - OPERATORS
========================= */

{
type:"mcq",
question:"Which operator is used for addition?",
options:[
"+",
"-",
"*",
"/"
],
answer:"+",
hint:"Arithmetic operator"
},

{
type:"mcq",
question:"Which operator compares equality?",
options:[
"==",
"=",
"!=",
">"
],
answer:"==",
hint:"Comparison operator"
},

{
type:"mcq",
question:"Which operator checks both conditions?",
options:[
"&&",
"||",
"!",
"=="
],
answer:"&&",
hint:"Logical AND"
},

{
type:"mcq",
question:"Which operator is ternary operator?",
options:[
"?:",
"&&",
"==",
"+="
],
answer:"?:",
hint:"Conditional operator"
},

/* =========================
MCQ - DECISION MAKING
========================= */

{
type:"mcq",
question:"Which statement checks condition?",
options:[
"if",
"for",
"while",
"switch"
],
answer:"if",
hint:"Decision making"
},

{
type:"mcq",
question:"Which statement handles multiple cases?",
options:[
"switch",
"if",
"while",
"for"
],
answer:"switch",
hint:"Case-based execution"
},

{
type:"mcq",
question:"Which keyword exits switch case?",
options:[
"break",
"stop",
"return",
"continue"
],
answer:"break",
hint:"Exit case"
},

/* =========================
MCQ - LOOPS
========================= */

{
type:"mcq",
question:"Which loop is best when iterations are known?",
options:[
"for",
"while",
"do while",
"switch"
],
answer:"for",
hint:"Fixed iterations"
},

{
type:"mcq",
question:"Which loop checks condition first?",
options:[
"while",
"do while",
"switch",
"if"
],
answer:"while",
hint:"Entry controlled"
},

{
type:"mcq",
question:"Which loop executes at least once?",
options:[
"do while",
"for",
"while",
"if"
],
answer:"do while",
hint:"Runs first"
},

/* =========================
CODING - OPACITY
========================= */

{
type:"code",
question:"Set opacity for div",

required:["opacity"],

hint:"Transparency",

solution:`div{
  opacity:0.5;
}`
},

/* =========================
CODING - FLEXBOX
========================= */

{
type:"code",
question:"Create Flexbox container",

required:["display:flex"],

hint:"Flex layout",

solution:`.container{
  display:flex;
  justify-content:center;
  align-items:center;
}`
},

{
type:"code",
question:"Flex direction column",

required:["flex-direction"],

hint:"Vertical layout",

solution:`.container{
  display:flex;
  flex-direction:column;
}`
},

/* =========================
CODING - GRID
========================= */

{
type:"code",
question:"Create Grid layout",

required:["display:grid"],

hint:"Grid system",

solution:`.container{
  display:grid;
  grid-template-columns:1fr 1fr 1fr;
  gap:20px;
}`
},

/* =========================
CODING - MEDIA QUERIES
========================= */

{
type:"code",
question:"Responsive media query",

required:["@media"],

hint:"Mobile responsive",

solution:`@media(max-width:768px){

  body{
    background:red;
  }

}`
},

/* =========================
CODING - JAVASCRIPT BASICS
========================= */

{
type:"code",
question:"JavaScript Hello World",

required:["console.log"],

hint:"Basic output",

solution:`console.log("Hello World");`
},

{
type:"code",
question:"Declare variables",

required:["let"],

hint:"Store values",

solution:`let name = "Ravi";
let age = 25;

console.log(name);
console.log(age);`
},

{
type:"code",
question:"Arithmetic operators example",

required:["+"],

hint:"Addition",

solution:`let a = 10;
let b = 20;

console.log(a+b);`
},

/* =========================
CODING - IF ELSE
========================= */

{
type:"code",
question:"if else example",

required:["if","else"],

hint:"Condition",

solution:`let age = 18;

if(age >= 18){
  console.log("Eligible");
}else{
  console.log("Not Eligible");
}`
},

{
type:"code",
question:"switch case example",

required:["switch"],

hint:"Multiple cases",

solution:`let day = 1;

switch(day){

  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  default:
    console.log("Invalid");
}`
},

/* =========================
CODING - LOOPS
========================= */

{
type:"code",
question:"for loop example",

required:["for"],

hint:"Repeat code",

solution:`for(let i=1;i<=5;i++){
  console.log(i);
}`
},

{
type:"code",
question:"while loop example",

required:["while"],

hint:"Condition loop",

solution:`let i=1;

while(i<=5){
  console.log(i);
  i++;
}`
}

];