/* Local retrieval provider. No network, no generated Scripture. */
const CompassEngine=(()=>{
const topics=[
['Parenting and anger','child children kid kids son daughter parenting father mother','anger angry yell yelling snap patience impatient frustration temper','Ephesians 6:1-4','Paul addresses children and fathers; fathers are instructed not to provoke their children but to bring them up in the Lord’s instruction.','James 1:19-27','James connects listening and restraint in anger with receiving and doing the Word.','Galatians 5:16-26','Paul contrasts the works of the flesh with the fruit of the Spirit.'],
['Financial anxiety','money bills rent debt financial paycheck afford broke income','worry fear stress anxious anxiety trust overwhelmed','Matthew 6:25-34','Jesus teaches His disciples to seek the kingdom rather than be consumed by anxiety about necessities. This does not promise a particular income.','Philippians 4:10-19','Paul describes contentment in both abundance and need, and thanks the church for its support.','Proverbs 21:5','This wisdom saying contrasts diligent planning with haste.'],
['Decisions and direction','decision choice opportunity job move home direction discernment career','god will trust wisdom choose guidance','James 1:2-8','James encourages believers facing trials to ask God for wisdom.','Proverbs 3:1-12','Wisdom calls for trust in the Lord rather than self-reliance.','Romans 12:1-2','Paul calls believers to offer themselves to God and be transformed through renewal of the mind.'],
['Forgiveness and harm','forgive forgiveness hurt betrayal resentment bitterness grudge offense','again repeatedly enemy abuse boundaries','Romans 12:17-21','Paul forbids personal vengeance and calls believers to overcome evil with good.','Ephesians 4:25-32','Paul calls the church to truthful speech, kindness and forgiveness.','Psalm 82:3-4','The psalm calls for justice and rescue of the vulnerable. Forgiveness does not require remaining in danger.'],
['Grief and loss','grief death died loss mourning funeral grieving','sad sorrow pain hope comfort','John 11:17-44','Jesus meets grieving people and weeps before raising Lazarus.','1 Thessalonians 4:13-18','Paul comforts believers grieving those who have died with hope in Christ’s return.','Psalm 34:17-18','The psalm describes the Lord’s nearness to the brokenhearted.'],
['Temptation and habits','temptation tempted addiction lust porn sin habit scrolling','stop overcome flesh struggle','Galatians 5:16-26','Paul calls believers to walk by the Spirit rather than gratify the flesh.','1 Corinthians 10:12-14','Paul warns against presumption and calls believers to flee idolatry, trusting God in temptation.','James 1:13-18','James distinguishes temptation from God’s good gifts.']];
const tokenize=s=>new Set((s.toLowerCase().match(/[a-z]+/g)||[]));
function retrieve(question,ranked){
 const q=question.toLowerCase().replace(/[’‘]/g,"'");
 const safety=/\b(suicide|kill myself|end my life|abuse|abusive|unsafe|violence|threatened)\b/i.test(q);
 const rules=[
 [144,/\b(mother|mom|mum|father|dad|parents?)\b/,/won.t (talk|speak|communicate)|doesn.t (talk|speak|communicate)|not (talking|speaking|communicating)|cut me off|shut me out|nothing to do with me|ignores me|stopped (talking|speaking)|distanc/],
 [138,/\b(children|kids?|sons?|daughters?|child)\b/,/won.t (talk|speak)|nothing to do with me|cut me off|shut me out|distanc|not talking/],
 [141,/\b(children|kids?|sons?|daughters?|child)\b/,/died|passed away|death/],
 [140,/\b(children|kids?|sons?|daughters?|child)\b/,/bullied|bullying/],
 [139,/\b(children|kids?|sons?|daughters?|child)\b/,/walking away from god|turning away from (god|faith)|lost (their|his|her) faith/],
 [142,/\b(children|kids?|sons?|daughters?|child)\b/,/afford|financial|provide|feed/],
 [143,/\b(children|kids?|sons?|daughters?|child)\b/,/disrespect|don.t respect|talk back/],
 [0,/\b(children|kids?|sons?|daughters?|child)\b/,/patience|impatient|angry|yell|snap|frustrat/],
 [1,/\b(children|kids?|sons?|daughters?|child)\b/,/won.t listen|don.t listen|disobey|not listening/],
 [14,/\b(wife|husband|spouse|marriage)\b/,/growing apart|disconnect|won.t talk|nothing to do|distanc/],
 [38,/\b(job|work|career)\b/,/don.t enjoy|hate|dislike/],
 [77,/\b(phone|scrolling|doomscrolling)\b/,/addict|stop|too much|doomscrolling/],
 [62,/\bgod\b/,/forgotten|abandoned|forsaken/], [88,/\bgod\b/,/silent|not speaking/],
 [28,/\b(bills|rent)\b/,/can.t pay|not enough|afford|behind/], [58,/\b(died|passed away|death)\b/,/loved one|mother|father|brother|sister|friend|someone/],
 [76,/\bsin\b/,/same|again|repeated|keep falling/], [27,/\bgod\b/,/will|own desire/]];
 let hit=rules.find(([id,a,b])=>a.test(q)&&b.test(q));
 let studies=hit?[DATA[hit[0]]]:[];
 if(!hit){const top=ranked[0],next=ranked[1];if(top&&top.score>=18&&(!next||top.score-next.score>=5))studies=[top.x];}
 if(safety&&!studies.length&&/abuse|abusive|violence|threatened/.test(q))studies=[DATA[17]];
 return {mode:'local',question,topics:[],studies,safety,clarify:studies.length?undefined:['I am struggling with a relationship','I need wisdom about a decision','I am struggling with fear or anxiety']};
}
return {retrieve};})();
