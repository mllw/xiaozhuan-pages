const g=2.834645669291339,w=297*g,b=210*g,c=190*g,y=c*2400/1860,u=(w-y)/2,j=(b-c)/2,d=`q
`+[y,0,0,c,u,j].map(o=>o.toFixed(4)).join(" ")+` cm
/PageImage Do
Q
`;async function m(o,R,f){if(!Number.isSafeInteger(o)||o<1)throw new RangeError("页数无效");const p=[],s=[0],h=[];let a=0;function n(e){if(a+=typeof e=="string"?e.length:e.size,a>=1e10)throw new RangeError("文件过大");p.push(e)}function r(e,i,t){s[e]=a,n(e+` 0 obj
<< `+i+` >>
`),t&&(n(`stream
`),n(t),n(`
endstream
`)),n(`endobj
`)}n(`%PDF-1.4
`),n(new Blob([new Uint8Array([37,226,227,207,211,10])])),r(1,"/Type /Catalog /Pages 2 0 R"),r(3,"/Length "+d.length,d);for(let e=0;e<o;e++){f.throwIfAborted();const i=await R(e);if(f.throwIfAborted(),!i?.size||i.type!=="image/jpeg")throw new Error("图片编码失败");const t=4+e*2;r(t,"/Type /XObject /Subtype /Image /Width 2400 /Height 1860 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+i.size,i),r(t+1,"/Type /Page /Parent 2 0 R /Resources << /XObject << /PageImage "+t+" 0 R >> >> /Contents 3 0 R"),h.push(t+1+" 0 R")}r(2,"/Type /Pages /MediaBox [0 0 "+w.toFixed(4)+" "+b.toFixed(4)+"] /Count "+o+" /Kids ["+h.join(" ")+"]");const l=a;n(`xref
0 `+s.length+`
0000000000 65535 f 
`);for(const e of s.slice(1))n(String(e).padStart(10,"0")+` 00000 n 
`);return n(`trailer
<< /Size `+s.length+` /Root 1 0 R >>
startxref
`+l+`
%%EOF
`),new Blob(p,{type:"application/pdf"})}export{m as pagePdf};
