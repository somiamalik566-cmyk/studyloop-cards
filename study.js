"use strict";
(function(root){
const DAY=86400000, MINS=60000;
function cleanCard(card) {
 if(!card || typeof card!=="object" || typeof card.front!=="string" || typeof card.back!=="string")
  throw Error("Each card needs question and answer text.");
 const front=card.front.trim(),back=card.back.trim();
 if(!front||!back||front.length>500||back.length>3000) throw Error("Question and answer must be nonempty and within length limits.");
 return {front,back};
}
function review(card,rating,now=Date.now()){
 if(!Number.isFinite(now))throw Error("Invalid review date.");
 if(!["again","good","easy"].includes(rating)) throw Error("Invalid review rating.");
 const current=Number.isFinite(card.interval)&&card.interval>=0?card.interval:0;
 const interval=rating==="again"?0:rating==="good"?Math.max(1,Math.round(current*2)):Math.max(3,Math.round(current*3));
 return {...card,interval,due:now+(rating==="again"?10*MINS:Math.min(interval,180)*DAY),reviews:(Number.isInteger(card.reviews)&&card.reviews>=0?card.reviews:0)+1};
}
function dueCards(cards,now=Date.now()){return cards.filter(c=>!Number.isFinite(c.due)||c.due<=now).slice().sort((a,b)=>(a.due||0)-(b.due||0))}
function importDeck(text){let value=JSON.parse(text);if(!Array.isArray(value)||value.length>1000)throw Error("Import must contain an array of up to 1,000 cards."); return value.map(cleanCard)}
const api={cleanCard,review,dueCards,importDeck,DAY,MINS};if(typeof module==="object"&&module.exports)module.exports=api;else root.StudyLoop=api;
})(globalThis);
