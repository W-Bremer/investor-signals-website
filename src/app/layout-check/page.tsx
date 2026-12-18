import { notFound } from "next/navigation";
export const metadata={title:"Responsive layout checks",robots:{index:false,follow:false}};
export default function QA(){
  if(process.env.VERCEL_ENV!=="preview")notFound();
  return <div style={{position:"absolute",top:0,left:0,zIndex:200,width:"100%",background:"#b5b5b5"}}>
  {[1440,390,375,320,768,1024,1280].map(w=><div id={"size"+w} key={w} style={{height:w>1100?610:865,width:"100%",overflow:"hidden"}}>
    <iframe src="/" title={w+" width"} width={w} height={w>1100?960:870} style={{transformOrigin:"top left",transform:w>1100?"scale(.62)":w===1024?"scale(.8)":""}}/>
  </div>)}</div>
}
