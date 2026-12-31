/* Their own photo, alive. The soft light in the steam is moved along the wind; the sky behind the words and everything with an edge stays exactly as the camera saw it. */
window.steam=(cv,img,mv)=>{const g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});if(!g)return null;
const V=`#version 300 es
in vec2 p;out vec2 s;void main(){s=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}`,F=`#version 300 es
precision highp float;in vec2 s;out vec4 o;uniform sampler2D j,m;uniform vec4 r,e;uniform vec2 z;uniform float t;
float n(vec2 q){return sin(q.x*1.7+sin(q.y*1.3))*.5+sin(q.x*3.1-q.y*2.3)*.3+sin(q.y*4.7+q.x)*.2;}
vec3 drift(vec2 u,vec2 f,float sp,float l){float a=fract(t*sp),b=fract(a+.5),w=abs(a*2.-1.);return mix(textureLod(j,u-f*(a-.5),l).rgb,textureLod(j,u-f*(b-.5),l).rgb,w)-textureLod(j,u,l).rgb;}
void main(){vec2 u=r.xy+s*r.zw,px=s*z;vec3 k=texture(m,u).rgb;
/* heat over the fresh mat, only close to its edge */
float d=e.x-px.x*e.y-px.y,h=smoothstep(e.z,0.,d)*step(0.,d)*e.w;
vec2 q=u;q.x+=h*n(vec2(px.y*.055+t*3.1,px.x*.012))*2.6*r.z/z.x;q.y+=h*n(vec2(px.x*.03-t*1.7,px.y*.05+t*2.))*1.4*r.w/z.y;
/* flags */
q+=k.b*vec2(.0008,.0019)*sin(u.x*230.+t*4.2+u.y*60.);
vec3 c=texture(j,q).rgb;
c+=k.r*(drift(u+vec2(n(u*14.+t*.05),n(u.yx*17.))*.004,vec2(-.062,-.03),.085,4.2)*1.25+drift(u,vec2(-.034,-.026),.14,3.)*.6);
o=vec4(c,1);}`;
const sh=(y,x)=>{const a=g.createShader(y);g.shaderSource(a,x);g.compileShader(a);return a},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,V));g.attachShader(P,sh(g.FRAGMENT_SHADER,F));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,2,0,0,2]),g.STATIC_DRAW);g.enableVertexAttribArray(0);const L=g.getAttribLocation(P,'p');g.enableVertexAttribArray(L);g.vertexAttribPointer(L,2,g.FLOAT,false,0,0);
const tx=(i,im)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT],[g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT],[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b)};
try{tx(0,img);tx(1,mv)}catch(x){return null}
const U=k=>g.getUniformLocation(P,k),uj=U('j'),um=U('m'),ur=U('r'),ue=U('e'),uz=U('z'),ut=U('t');g.uniform1i(uj,0);g.uniform1i(um,1);
return{draw(w,h,R,E,t){const q=Math.min(devicePixelRatio||1,innerWidth<769?1.5:2),a=Math.round(w*q),b=Math.round(h*q);if(cv.width!=a||cv.height!=b){cv.width=a;cv.height=b}g.viewport(0,0,a,b);g.uniform4f(ur,...R);g.uniform4f(ue,...E);g.uniform2f(uz,w,h);g.uniform1f(ut,t);g.drawArrays(g.TRIANGLES,0,3)}}};
