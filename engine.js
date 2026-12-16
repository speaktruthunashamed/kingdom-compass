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
 const q=question.toLowerCase().replace(/[’‘]/g,"'"); const w=tokenize(q);
 const family=/\b(child(?:ren)?|kids?|sons?|daughters?|teen(?:ager)?s?)\b/.test(q);
 const safety=/\b(suicide|kill myself|end my life|abuse|abusive|unsafe|violence|threatened)\b/i.test(q);
 const matched=family?FAMILY_CONTEXT.map((r,i)=>({r,i})).filter(({r})=>new RegExp(r[1],'i').test(q)):[];
 const anger=/\b(anger|angry|yell\w*|snap\w*|patience|impatient|frustrat\w*|temper|shout\w*)\b/.test(q);
 const obedience=/\b(obey|disobey\w*|misbehav\w*|won.t listen|not listening|don.t listen|disciplin\w*)\b/.test(q);
 let studies=[],selected=[];
 if(family){studies=matched.map(({i})=>DATA[DATA.length-FAMILY_CONTEXT.length+i]); if(anger){selected.push(topics[0]);studies.push(DATA[0]);} if(obedience)studies.push(DATA[1]);
 if(!studies.length)return {mode:'local',question,topics:[],studies:[],safety,clarify:['My children are distancing themselves from me','My children won’t listen to me','My children are walking away from God','My child is being bullied','I cannot financially provide for my children','I am losing patience with my children','My child died']};
 }else{selected=topics.slice(1).filter(t=>t[1].split(' ').some(v=>w.has(v))).slice(0,3); studies=ranked.filter(y=>y.score>=5).slice(0,3).map(y=>y.x);}
 if(family&&/\b(bills|money|financial|debt|rent)\b/.test(q))selected.push(topics[1]);
 return {mode:'local',question,topics:selected.map(t=>({title:t[0],passages:[3,5,7].map(i=>({reference:t[i],context:t[i+1]}))})),studies:[...new Set(studies)],safety};
}
return {retrieve};})();
