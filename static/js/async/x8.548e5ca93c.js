"use strict";(self.rspackChunk_aboard_docs=self.rspackChunk_aboard_docs||[]).push([["x8"],{gw(e,t,a){function i(e,t){e.accDescr&&t.setAccDescription?.(e.accDescr),e.accTitle&&t.setAccTitle?.(e.accTitle),e.title&&t.setDiagramTitle?.(e.title)}(0,a.r("sn6").K)(i,"populateCommonDb"),a.d(t,{},{S:i})},LFM(e,t,a){var i=a.r("gw"),r=a.r("fK"),l=a.r("IIO"),s=a.r("zR"),n=a.r("BL"),o=a.r("sn6"),c=a.r("Ig"),d=a.r("ug"),p=a.r("oP"),g=s.UI.pie,h={sections:new Map,showData:!1,config:g},u=h.sections,f=h.showData,m=structuredClone(g),x=(0,o.K)(()=>structuredClone(m),"getConfig"),$=(0,o.K)(()=>{u=new Map,f=h.showData,(0,s.IU)()},"clear"),w=(0,o.K)(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);u.has(e)||(u.set(e,t),n.R.debug(`added new section: ${e}, with value: ${t}`))},"addSection"),S=(0,o.K)(()=>u,"getSections"),y=(0,o.K)(e=>{f=e},"setShowData"),b=(0,o.K)(()=>f,"getShowData"),C={getConfig:x,clear:$,setDiagramTitle:s.ke,getDiagramTitle:s.ab,setAccTitle:s.SV,getAccTitle:s.iN,setAccDescription:s.EI,getAccDescription:s.m7,addSection:w,getSections:S,setShowData:y,getShowData:b},D=(0,o.K)((e,t)=>{(0,i.S)(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},"populateDb"),T={parse:(0,o.K)(async e=>{let t=await (0,c.qg)("pie",e);n.R.debug(t),D(t,C)},"parse")},k=(0,o.K)(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,"getStyles"),v=(0,o.K)(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),a=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return(0,d.rL)().value(e=>e.value).sort(null)(a)},"createPieArcs"),K=(0,o.K)((e,t,a,i)=>{n.R.debug("rendering pie chart\n"+e);let o=i.db,c=(0,s.D7)(),g=(0,l.$t)(o.getConfig(),c.pie),h=(0,r.D)(t),u=h.append("g");u.attr("transform","translate(225,225)");let{themeVariables:f}=c,[m]=(0,l.I5)(f.pieOuterStrokeWidth);m??=2;let x=g.legendPosition,$=g.textPosition,w=g.donutHole>0&&g.donutHole<=.9?g.donutHole:0,S=(0,d.JL)().innerRadius(185*w).outerRadius(185),y=(0,d.JL)().innerRadius(185*$).outerRadius(185*$),b=u.append("g");b.append("circle").attr("cx",0).attr("cy",0).attr("r",185+m/2).attr("class","pieOuterCircle");let C=o.getSections(),D=v(C),T=[f.pie1,f.pie2,f.pie3,f.pie4,f.pie5,f.pie6,f.pie7,f.pie8,f.pie9,f.pie10,f.pie11,f.pie12],k=0;C.forEach(e=>{k+=e});let K=D.filter(e=>"0"!==(e.data.value/k*100).toFixed(0)),A=(0,p.UM)(T).domain([...C.keys()]);b.selectAll("mySlices").data(K).enter().append("path").attr("d",S).attr("fill",e=>A(e.data.label)).attr("class",e=>{let t="pieCircle";return"hover"===g.highlightSlice?t+=" highlightedOnHover":g.highlightSlice===e.data.label&&(t+=" highlighted"),t}),b.selectAll("mySlices").data(K).enter().append("text").text(e=>(e.data.value/k*100).toFixed(0)+"%").attr("transform",e=>"translate("+y.centroid(e)+")").style("text-anchor","middle").attr("class","slice");let R=u.append("text").text(o.getDiagramTitle()).attr("x",0).attr("y",-200).attr("class","pieTitleText"),O=[...C.entries()].map(([e,t])=>({label:e,value:t})),M=u.selectAll(".legend").data(O).enter().append("g").attr("class","legend");M.append("rect").attr("width",18).attr("height",18).style("fill",e=>A(e.label)).style("stroke",e=>A(e.label)),M.append("text").attr("x",22).attr("y",14).text(e=>o.getShowData()?`${e.label} [${e.value}]`:e.label);let z=Math.max(...M.selectAll("text").nodes().map(e=>e?.getBoundingClientRect().width??0)),I=450,L=490,F=22*O.length;switch(x){case"center":M.attr("transform",(e,t)=>"translate("+(-z/2-22)+","+(22*t-22*O.length/2)+")");break;case"top":I+=F,M.attr("transform",(e,t)=>`translate(${-z/2-22}, ${22*t-185})`),b.attr("transform",()=>`translate(0, ${F+22})`);break;case"bottom":I+=F,M.attr("transform",(e,t)=>"translate("+(-z/2-22)+","+(22*t- -207)+")");break;case"left":L+=22+z,M.attr("transform",(e,t)=>"translate(-207,"+(22*t-22*O.length/2)+")"),b.attr("transform",()=>`translate(${z+18+4}, 0)`);break;default:L+=22+z,M.attr("transform",(e,t)=>"translate(216,"+(22*t-22*O.length/2)+")")}let H=R.node()?.getBoundingClientRect().width??0,B=Math.min(0,225-H/2),P=Math.max(L,225+H/2)-B;h.attr("viewBox",`${B} 0 ${P} ${I}`),(0,s.a$)(h,I,P,g.useMaxWidth)},"draw");a.d(t,{},{diagram:{parser:T,db:C,renderer:{draw:K},styles:k}})}}]);