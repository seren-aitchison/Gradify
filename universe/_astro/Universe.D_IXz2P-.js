import{t as le}from"./AnimatePresence.2zVHfCo0.js";import{A as i,B,F as e,G as t,H as a,I as o,J as s,L as c,M as l,N as u,P as d,U as f,V as p,W as m,Y as h,at as g,ct as _,dt as v,et as y,i as ee,it as te,lt as b,nt as ne,q as re,r as ie,rt as ae,s as oe,st as x,t as se,ut as S,z as ce}from"./Canvas3D.CULVTkzm.js";import{a as n,n as r}from"./scheduler.B2TYSML8.js";import{p as ue}from"./add-dom-event.DhspxPW1.js";import{n as de,t as et}from"./Html.ChARhmxw.js";var tt=parseInt(`188`.replace(/\D+/g,``)),nt=tt>=125?`uv1`:`uv2`,rt=new c,it=new b,at=class extends a{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new p([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new p([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new f(t,6,1);return this.setAttribute(`instanceStart`,new m(n,3,0)),this.setAttribute(`instanceEnd`,new m(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new f(n,t*2,1);return this.setAttribute(`instanceColorStart`,new m(r,t,0)),this.setAttribute(`instanceColorEnd`,new m(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new v(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new c);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),rt.setFromBufferAttribute(t),this.boundingBox.union(rt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new te),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)it.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(it)),it.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(it));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},ot=class extends at{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},st=class extends ae{constructor(e){super({type:`LineMaterial`,uniforms:x.clone(x.merge([o.common,o.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new _(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${tt>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},w=new S,ct=new b,lt=new b,T=new S,E=new S,D=new S,ut=new b,dt=new s,O=new t,en=new b,tn=new c,nn=new te,k=new S,A,j;function rn(e,t,n){return k.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),k.multiplyScalar(1/k.w),k.x=j/n.width,k.y=j/n.height,k.applyMatrix4(e.projectionMatrixInverse),k.multiplyScalar(1/k.w),Math.abs(Math.max(k.x,k.y))}var an=class extends h{constructor(e=new at,t=new st({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)ct.fromBufferAttribute(t,e),lt.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+ct.distanceTo(lt);let i=new f(r,2,1);return e.setAttribute(`instanceDistanceStart`,new m(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new m(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;A=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;j=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),nn.copy(o.boundingSphere).applyMatrix4(a),c=n?j*.5:rn(r,Math.max(r.near,nn.distanceToPoint(A.origin)),s.resolution),nn.radius+=c,A.intersectsSphere(nn)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),tn.copy(o.boundingBox).applyMatrix4(a),l=n?j*.5:rn(r,Math.max(r.near,tn.distanceToPoint(A.origin)),s.resolution),tn.expandByScalar(l),A.intersectsBox(tn)!==!1&&(n?function(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){O.start.fromBufferAttribute(i,r),O.end.fromBufferAttribute(a,r),O.applyMatrix4(n);let o=new b,s=new b;A.distanceSqToSegment(O.start,O.end,s,o),s.distanceTo(o)<j*.5&&t.push({point:s,pointOnLine:o,distance:A.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[nt]:null})}}(this,t):function(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;A.at(1,D),D.w=1,D.applyMatrix4(t.matrixWorldInverse),D.applyMatrix4(r),D.multiplyScalar(1/D.w),D.x*=i.x/2,D.y*=i.y/2,D.z=0,ut.copy(D),dt.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(T.fromBufferAttribute(s,t),E.fromBufferAttribute(c,t),T.w=1,E.w=1,T.applyMatrix4(dt),E.applyMatrix4(dt),T.z>u&&E.z>u)continue;if(T.z>u){let e=T.z-E.z,t=(T.z-u)/e;T.lerp(E,t)}else if(E.z>u){let e=E.z-T.z,t=(E.z-u)/e;E.lerp(T,t)}T.applyMatrix4(r),E.applyMatrix4(r),T.multiplyScalar(1/T.w),E.multiplyScalar(1/E.w),T.x*=i.x/2,T.y*=i.y/2,E.x*=i.x/2,E.y*=i.y/2,O.start.copy(T),O.start.z=0,O.end.copy(E),O.end.z=0;let o=O.closestPointToPointParameter(ut,!0);O.at(o,en);let l=re.lerp(T.z,E.z,o),d=l>=-1&&l<=1,f=ut.distanceTo(en)<j*.5;if(d&&f){O.start.fromBufferAttribute(s,t),O.end.fromBufferAttribute(c,t),O.start.applyMatrix4(a),O.end.applyMatrix4(a);let r=new b,i=new b;A.distanceSqToSegment(O.start,O.end,i,r),n.push({point:i,pointOnLine:r,distance:A.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[nt]:null})}}}(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(w),this.material.uniforms.resolution.value.set(w.z,w.w))}},on=class extends an{constructor(e=new ot,t=new st({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},M=n(r()),N=n(r(),1),sn=M.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:o,...s},c){var l;let u=d(e=>e.size),f=M.useMemo(()=>a?new an:new on,[a]),[p]=M.useState(()=>new st),m=(n==null||(l=n[0])==null?void 0:l.length)===4?4:3,h=M.useMemo(()=>{let r=a?new at:new ot,i=e.map(e=>{let t=Array.isArray(e);return e instanceof b||e instanceof S?[e.x,e.y,e.z]:e instanceof _?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof B?e.toArray():e);r.setColors(e.flat(),m)}return r},[e,a,n,m]);return M.useLayoutEffect(()=>{f.computeLineDistances()},[e,f]),M.useLayoutEffect(()=>{o?p.defines.USE_DASH=``:delete p.defines.USE_DASH,p.needsUpdate=!0},[o,p]),M.useEffect(()=>()=>{h.dispose(),p.dispose()},[h]),M.createElement(`primitive`,de({object:f,ref:c},s),M.createElement(`primitive`,{object:h,attach:`geometry`}),M.createElement(`primitive`,de({object:p,attach:`material`,color:t,vertexColors:!!n,resolution:[u.width,u.height],linewidth:r??i??1,dashed:o,transparent:m===4},s)))}),cn=parseInt(`188`.replace(/\D+/g,``)),P={LEFT:1,RIGHT:2,MIDDLE:4},F=Object.freeze({NONE:0,ROTATE:1,TRUCK:2,SCREEN_PAN:4,OFFSET:8,DOLLY:16,ZOOM:32,TOUCH_ROTATE:64,TOUCH_TRUCK:128,TOUCH_SCREEN_PAN:256,TOUCH_OFFSET:512,TOUCH_DOLLY:1024,TOUCH_ZOOM:2048,TOUCH_DOLLY_TRUCK:4096,TOUCH_DOLLY_SCREEN_PAN:8192,TOUCH_DOLLY_OFFSET:16384,TOUCH_DOLLY_ROTATE:32768,TOUCH_ZOOM_TRUCK:65536,TOUCH_ZOOM_OFFSET:131072,TOUCH_ZOOM_SCREEN_PAN:262144,TOUCH_ZOOM_ROTATE:524288}),I={NONE:0,IN:1,OUT:-1};function L(e){return e.isPerspectiveCamera}function R(e){return e.isOrthographicCamera}var z=Math.PI*2,ln=Math.PI/2,un=1e-5,dn=Math.PI/180;function C(e,t,n){return Math.max(t,Math.min(n,e))}function V(e,t=un){return Math.abs(e)<t}function H(e,t,n=un){return V(e-t,n)}function er(e,t){return Math.round(e/t)*t}function tr(e){return isFinite(e)?e:e<0?-Number.MAX_VALUE:Number.MAX_VALUE}function nr(e){return Math.abs(e)<Number.MAX_VALUE?e:e*(1/0)}function rr(e,t,n,r,i=1/0,a){r=Math.max(1e-4,r);let o=2/r,s=o*a,c=1/(1+s+.48*s*s+.235*s*s*s),l=e-t,u=t,d=i*r;l=C(l,-d,d),t=e-l;let f=(n.value+o*l)*a;n.value=(n.value-o*f)*c;let p=t+(l+f)*c;return u-e>0==p>u&&(p=u,n.value=(p-u)/a),p}function ir(e,t,n,r,i=1/0,a,o){r=Math.max(1e-4,r);let s=2/r,c=s*a,l=1/(1+c+.48*c*c+.235*c*c*c),u=t.x,d=t.y,f=t.z,p=e.x-u,m=e.y-d,h=e.z-f,g=u,_=d,v=f,y=i*r,ee=y*y,te=p*p+m*m+h*h;if(te>ee){let e=Math.sqrt(te);p=p/e*y,m=m/e*y,h=h/e*y}u=e.x-p,d=e.y-m,f=e.z-h;let b=(n.x+s*p)*a,ne=(n.y+s*m)*a,re=(n.z+s*h)*a;n.x=(n.x-s*b)*l,n.y=(n.y-s*ne)*l,n.z=(n.z-s*re)*l,o.x=u+(p+b)*l,o.y=d+(m+ne)*l,o.z=f+(h+re)*l;let ie=g-e.x,ae=_-e.y,oe=v-e.z,x=o.x-g,se=o.y-_,S=o.z-v;return ie*x+ae*se+oe*S>0&&(o.x=g,o.y=_,o.z=v,n.x=(o.x-g)/a,n.y=(o.y-_)/a,n.z=(o.z-v)/a),o}function ar(e,t){t.set(0,0),e.forEach(e=>{t.x+=e.clientX,t.y+=e.clientY}),t.x/=e.length,t.y/=e.length}function or(e,t){return R(e)?(console.warn(`${t} is not supported in OrthographicCamera`),!0):!1}var sr=class{_listeners={};addEventListener(e,t){let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}removeAllEventListeners(e){e?Array.isArray(this._listeners[e])&&(this._listeners[e].length=0):this._listeners={}}dispatchEvent(e){let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e)}}},cr=`3.1.2`,lr=1/8,ur=/Mac/.test(globalThis?.navigator?.platform),U,dr,ei,ti,W,G,K,q,ni,J,Y,X,ri,ii,Z,ai,Q,oi,si,ci,li,ui,di,ea=class e extends sr{static install(e){U=e.THREE,dr=Object.freeze(new U.Vector3(0,0,0)),ei=Object.freeze(new U.Vector3(0,1,0)),ti=Object.freeze(new U.Vector3(0,0,1)),W=new U.Vector2,G=new U.Vector3,K=new U.Vector3,q=new U.Vector3,ni=new U.Vector3,J=new U.Vector3,Y=new U.Vector3,X=new U.Vector3,ri=new U.Vector3,ii=new U.Vector3,Z=new U.Spherical,ai=new U.Spherical,Q=new U.Box3,oi=new U.Box3,si=new U.Sphere,ci=new U.Quaternion,li=new U.Quaternion,ui=new U.Matrix4,di=new U.Raycaster}static get ACTION(){return F}minPolarAngle=0;maxPolarAngle=Math.PI;minAzimuthAngle=-1/0;maxAzimuthAngle=1/0;minDistance=2**-52;maxDistance=1/0;infinityDolly=!1;minZoom=.01;maxZoom=1/0;smoothTime=.25;draggingSmoothTime=.125;maxSpeed=1/0;azimuthRotateSpeed=1;polarRotateSpeed=1;dollySpeed=1;dollyDragInverted=!1;truckSpeed=2;dollyToCursor=!1;dragToOffset=!1;boundaryFriction=0;restThreshold=.01;colliderMeshes=[];mouseButtons;touches;cancel=()=>{};lockPointer;unlockPointer;_enabled=!0;_camera;_yAxisUpSpace;_yAxisUpSpaceInverse;_state=F.NONE;_domElement;_viewport=null;_target;_targetEnd;_focalOffset;_focalOffsetEnd;_spherical;_sphericalEnd;_lastDistance;_zoom;_zoomEnd;_lastZoom;_cameraUp0;_target0;_position0;_zoom0;_focalOffset0;_dollyControlCoord;_changedDolly=0;_changedZoom=0;_nearPlaneCorners;_hasRested=!0;_boundary;_boundaryEnclosesCamera=!1;_needsUpdate=!0;_updatedLastTime=!1;_elementRect=new DOMRect;_isDragging=!1;_dragNeedsUpdate=!0;_activePointers=[];_lockedPointer=null;_interactiveArea=new DOMRect(0,0,1,1);_isUserControllingRotate=!1;_isUserControllingDolly=!1;_isUserControllingTruck=!1;_isUserControllingOffset=!1;_isUserControllingZoom=!1;_lastDollyDirection=I.NONE;_thetaVelocity={value:0};_phiVelocity={value:0};_radiusVelocity={value:0};_targetVelocity=new U.Vector3;_focalOffsetVelocity=new U.Vector3;_zoomVelocity={value:0};set verticalDragToForward(e){console.warn("camera-controls: `verticalDragToForward` was removed. Use `mouseButtons.left = CameraControls.ACTION.SCREEN_PAN` instead.")}constructor(t,n){super(),U===void 0&&console.error("camera-controls: `THREE` is undefined. You must first run `CameraControls.install( { THREE: THREE } )`. Check the docs for further information."),this._camera=t,this._yAxisUpSpace=new U.Quaternion().setFromUnitVectors(this._camera.up,ei),this._yAxisUpSpaceInverse=this._yAxisUpSpace.clone().invert(),this._state=F.NONE,this._target=new U.Vector3,this._targetEnd=this._target.clone(),this._focalOffset=new U.Vector3,this._focalOffsetEnd=this._focalOffset.clone(),this._spherical=new U.Spherical().setFromVector3(G.copy(this._camera.position).applyQuaternion(this._yAxisUpSpace)),this._sphericalEnd=this._spherical.clone(),this._lastDistance=this._spherical.radius,this._zoom=this._camera.zoom,this._zoomEnd=this._zoom,this._lastZoom=this._zoom,this._nearPlaneCorners=[new U.Vector3,new U.Vector3,new U.Vector3,new U.Vector3],this._updateNearPlaneCorners(),this._boundary=new U.Box3(new U.Vector3(-1/0,-1/0,-1/0),new U.Vector3(1/0,1/0,1/0)),this._cameraUp0=this._camera.up.clone(),this._target0=this._target.clone(),this._position0=this._camera.position.clone(),this._zoom0=this._zoom,this._focalOffset0=this._focalOffset.clone(),this._dollyControlCoord=new U.Vector2,this.mouseButtons={left:F.ROTATE,middle:F.DOLLY,right:F.TRUCK,wheel:L(this._camera)?F.DOLLY:R(this._camera)?F.ZOOM:F.NONE},this.touches={one:F.TOUCH_ROTATE,two:L(this._camera)?F.TOUCH_DOLLY_TRUCK:R(this._camera)?F.TOUCH_ZOOM_TRUCK:F.NONE,three:F.TOUCH_TRUCK};let r=new U.Vector2,i=new U.Vector2,a=new U.Vector2,o=e=>{if(!this._enabled||!this._domElement)return;if(this._interactiveArea.left!==0||this._interactiveArea.top!==0||this._interactiveArea.width!==1||this._interactiveArea.height!==1){let t=this._domElement.getBoundingClientRect(),n=e.clientX/t.width,r=e.clientY/t.height;if(n<this._interactiveArea.left||n>this._interactiveArea.right||r<this._interactiveArea.top||r>this._interactiveArea.bottom)return}let t=e.pointerType===`mouse`?(e.buttons&P.LEFT)===P.LEFT?P.LEFT:(e.buttons&P.MIDDLE)===P.MIDDLE?P.MIDDLE:(e.buttons&P.RIGHT)===P.RIGHT?P.RIGHT:null:null;if(t!==null){let e=this._findPointerByMouseButton(t);e&&this._disposePointer(e)}if((e.buttons&P.LEFT)===P.LEFT&&this._lockedPointer)return;let n={pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY,deltaX:0,deltaY:0,mouseButton:t};this._activePointers.push(n),this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c),this._domElement.ownerDocument.addEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.addEventListener(`pointerup`,c),this._isDragging=!0,f(e)},s=e=>{e.cancelable&&e.preventDefault();let t=e.pointerId,n=this._lockedPointer||this._findPointerById(t);if(n){if(n.clientX=e.clientX,n.clientY=e.clientY,n.deltaX=e.movementX,n.deltaY=e.movementY,this._state=0,e.pointerType===`touch`)switch(this._activePointers.length){case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three}else(!this._isDragging&&this._lockedPointer||this._isDragging&&(e.buttons&P.LEFT)===P.LEFT)&&(this._state|=this.mouseButtons.left),this._isDragging&&(e.buttons&P.MIDDLE)===P.MIDDLE&&(this._state|=this.mouseButtons.middle),this._isDragging&&(e.buttons&P.RIGHT)===P.RIGHT&&(this._state|=this.mouseButtons.right);p()}},c=e=>{let t=this._findPointerById(e.pointerId);if(!(t&&t===this._lockedPointer)){if(t&&this._disposePointer(t),e.pointerType===`touch`)switch(this._activePointers.length){case 0:this._state=F.NONE;break;case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three}else this._state=F.NONE;m()}},l=-1,u=e=>{if(!this._domElement||!this._enabled||this.mouseButtons.wheel===F.NONE)return;if(this._interactiveArea.left!==0||this._interactiveArea.top!==0||this._interactiveArea.width!==1||this._interactiveArea.height!==1){let t=this._domElement.getBoundingClientRect(),n=e.clientX/t.width,r=e.clientY/t.height;if(n<this._interactiveArea.left||n>this._interactiveArea.right||r<this._interactiveArea.top||r>this._interactiveArea.bottom)return}if(e.preventDefault(),this.dollyToCursor||this.mouseButtons.wheel===F.ROTATE||this.mouseButtons.wheel===F.TRUCK){let e=performance.now();l-e<1e3&&this._getClientRect(this._elementRect),l=e}let t=ur?-1:-3,n=e.deltaMode===1&&!e.ctrlKey?e.deltaY/t:e.deltaY/(t*10),r=this.dollyToCursor?(e.clientX-this._elementRect.x)/this._elementRect.width*2-1:0,i=this.dollyToCursor?(e.clientY-this._elementRect.y)/this._elementRect.height*-2+1:0;switch(e.ctrlKey?F.ZOOM:this.mouseButtons.wheel){case F.ROTATE:this._rotateInternal(e.deltaX,e.deltaY),this._isUserControllingRotate=!0;break;case F.TRUCK:this._truckInternal(e.deltaX,e.deltaY,!1,!1),this._isUserControllingTruck=!0;break;case F.SCREEN_PAN:this._truckInternal(e.deltaX,e.deltaY,!1,!0),this._isUserControllingTruck=!0;break;case F.OFFSET:this._truckInternal(e.deltaX,e.deltaY,!0,!1),this._isUserControllingOffset=!0;break;case F.DOLLY:this._dollyInternal(-n,r,i),this._isUserControllingDolly=!0;break;case F.ZOOM:this._zoomInternal(-n,r,i),this._isUserControllingZoom=!0}this.dispatchEvent({type:`control`})},d=t=>{if(this._domElement&&this._enabled){if(this.mouseButtons.right===e.ACTION.NONE){let e=t instanceof PointerEvent?t.pointerId:0,n=this._findPointerById(e);n&&this._disposePointer(n),this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c)}else t.preventDefault()}},f=e=>{if(this._enabled){if(ar(this._activePointers,W),this._getClientRect(this._elementRect),r.copy(W),i.copy(W),this._activePointers.length>=2){let e=W.x-this._activePointers[1].clientX,t=W.y-this._activePointers[1].clientY,n=Math.sqrt(e*e+t*t);a.set(0,n);let r=(this._activePointers[0].clientX+this._activePointers[1].clientX)*.5,o=(this._activePointers[0].clientY+this._activePointers[1].clientY)*.5;i.set(r,o)}if(this._state=0,!e)this._lockedPointer&&(this._state|=this.mouseButtons.left);else if(`pointerType`in e&&e.pointerType===`touch`)switch(this._activePointers.length){case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three}else!this._lockedPointer&&(e.buttons&P.LEFT)===P.LEFT&&(this._state|=this.mouseButtons.left),(e.buttons&P.MIDDLE)===P.MIDDLE&&(this._state|=this.mouseButtons.middle),(e.buttons&P.RIGHT)===P.RIGHT&&(this._state|=this.mouseButtons.right);((this._state&F.ROTATE)===F.ROTATE||(this._state&F.TOUCH_ROTATE)===F.TOUCH_ROTATE||(this._state&F.TOUCH_DOLLY_ROTATE)===F.TOUCH_DOLLY_ROTATE||(this._state&F.TOUCH_ZOOM_ROTATE)===F.TOUCH_ZOOM_ROTATE)&&(this._sphericalEnd.theta=this._spherical.theta,this._sphericalEnd.phi=this._spherical.phi,this._thetaVelocity.value=0,this._phiVelocity.value=0),((this._state&F.TRUCK)===F.TRUCK||(this._state&F.SCREEN_PAN)===F.SCREEN_PAN||(this._state&F.TOUCH_TRUCK)===F.TOUCH_TRUCK||(this._state&F.TOUCH_SCREEN_PAN)===F.TOUCH_SCREEN_PAN||(this._state&F.TOUCH_DOLLY_TRUCK)===F.TOUCH_DOLLY_TRUCK||(this._state&F.TOUCH_DOLLY_SCREEN_PAN)===F.TOUCH_DOLLY_SCREEN_PAN||(this._state&F.TOUCH_ZOOM_TRUCK)===F.TOUCH_ZOOM_TRUCK||(this._state&F.TOUCH_ZOOM_SCREEN_PAN)===F.TOUCH_DOLLY_SCREEN_PAN)&&(this._targetEnd.copy(this._target),this._targetVelocity.set(0,0,0)),((this._state&F.DOLLY)===F.DOLLY||(this._state&F.TOUCH_DOLLY)===F.TOUCH_DOLLY||(this._state&F.TOUCH_DOLLY_TRUCK)===F.TOUCH_DOLLY_TRUCK||(this._state&F.TOUCH_DOLLY_SCREEN_PAN)===F.TOUCH_DOLLY_SCREEN_PAN||(this._state&F.TOUCH_DOLLY_OFFSET)===F.TOUCH_DOLLY_OFFSET||(this._state&F.TOUCH_DOLLY_ROTATE)===F.TOUCH_DOLLY_ROTATE)&&(this._sphericalEnd.radius=this._spherical.radius,this._radiusVelocity.value=0),((this._state&F.ZOOM)===F.ZOOM||(this._state&F.TOUCH_ZOOM)===F.TOUCH_ZOOM||(this._state&F.TOUCH_ZOOM_TRUCK)===F.TOUCH_ZOOM_TRUCK||(this._state&F.TOUCH_ZOOM_SCREEN_PAN)===F.TOUCH_ZOOM_SCREEN_PAN||(this._state&F.TOUCH_ZOOM_OFFSET)===F.TOUCH_ZOOM_OFFSET||(this._state&F.TOUCH_ZOOM_ROTATE)===F.TOUCH_ZOOM_ROTATE)&&(this._zoomEnd=this._zoom,this._zoomVelocity.value=0),((this._state&F.OFFSET)===F.OFFSET||(this._state&F.TOUCH_OFFSET)===F.TOUCH_OFFSET||(this._state&F.TOUCH_DOLLY_OFFSET)===F.TOUCH_DOLLY_OFFSET||(this._state&F.TOUCH_ZOOM_OFFSET)===F.TOUCH_ZOOM_OFFSET)&&(this._focalOffsetEnd.copy(this._focalOffset),this._focalOffsetVelocity.set(0,0,0)),this.dispatchEvent({type:`controlstart`})}},p=()=>{if(!this._enabled||!this._dragNeedsUpdate)return;this._dragNeedsUpdate=!1,ar(this._activePointers,W);let e=this._domElement&&this._domElement.ownerDocument.pointerLockElement===this._domElement?this._lockedPointer||this._activePointers[0]:null,t=e?-e.deltaX:i.x-W.x,n=e?-e.deltaY:i.y-W.y;if(i.copy(W),((this._state&F.ROTATE)===F.ROTATE||(this._state&F.TOUCH_ROTATE)===F.TOUCH_ROTATE||(this._state&F.TOUCH_DOLLY_ROTATE)===F.TOUCH_DOLLY_ROTATE||(this._state&F.TOUCH_ZOOM_ROTATE)===F.TOUCH_ZOOM_ROTATE)&&(this._rotateInternal(t,n),this._isUserControllingRotate=!0),(this._state&F.DOLLY)===F.DOLLY||(this._state&F.ZOOM)===F.ZOOM){let e=this.dollyToCursor?(r.x-this._elementRect.x)/this._elementRect.width*2-1:0,t=this.dollyToCursor?(r.y-this._elementRect.y)/this._elementRect.height*-2+1:0,i=this.dollyDragInverted?-1:1;(this._state&F.DOLLY)===F.DOLLY?(this._dollyInternal(i*n*lr,e,t),this._isUserControllingDolly=!0):(this._zoomInternal(i*n*lr,e,t),this._isUserControllingZoom=!0)}if((this._state&F.TOUCH_DOLLY)===F.TOUCH_DOLLY||(this._state&F.TOUCH_ZOOM)===F.TOUCH_ZOOM||(this._state&F.TOUCH_DOLLY_TRUCK)===F.TOUCH_DOLLY_TRUCK||(this._state&F.TOUCH_ZOOM_TRUCK)===F.TOUCH_ZOOM_TRUCK||(this._state&F.TOUCH_DOLLY_SCREEN_PAN)===F.TOUCH_DOLLY_SCREEN_PAN||(this._state&F.TOUCH_ZOOM_SCREEN_PAN)===F.TOUCH_ZOOM_SCREEN_PAN||(this._state&F.TOUCH_DOLLY_OFFSET)===F.TOUCH_DOLLY_OFFSET||(this._state&F.TOUCH_ZOOM_OFFSET)===F.TOUCH_ZOOM_OFFSET||(this._state&F.TOUCH_DOLLY_ROTATE)===F.TOUCH_DOLLY_ROTATE||(this._state&F.TOUCH_ZOOM_ROTATE)===F.TOUCH_ZOOM_ROTATE){let e=W.x-this._activePointers[1].clientX,t=W.y-this._activePointers[1].clientY,n=Math.sqrt(e*e+t*t),r=a.y-n;a.set(0,n);let o=this.dollyToCursor?(i.x-this._elementRect.x)/this._elementRect.width*2-1:0,s=this.dollyToCursor?(i.y-this._elementRect.y)/this._elementRect.height*-2+1:0;(this._state&F.TOUCH_DOLLY)===F.TOUCH_DOLLY||(this._state&F.TOUCH_DOLLY_ROTATE)===F.TOUCH_DOLLY_ROTATE||(this._state&F.TOUCH_DOLLY_TRUCK)===F.TOUCH_DOLLY_TRUCK||(this._state&F.TOUCH_DOLLY_SCREEN_PAN)===F.TOUCH_DOLLY_SCREEN_PAN||(this._state&F.TOUCH_DOLLY_OFFSET)===F.TOUCH_DOLLY_OFFSET?(this._dollyInternal(r*lr,o,s),this._isUserControllingDolly=!0):(this._zoomInternal(r*lr,o,s),this._isUserControllingZoom=!0)}((this._state&F.TRUCK)===F.TRUCK||(this._state&F.TOUCH_TRUCK)===F.TOUCH_TRUCK||(this._state&F.TOUCH_DOLLY_TRUCK)===F.TOUCH_DOLLY_TRUCK||(this._state&F.TOUCH_ZOOM_TRUCK)===F.TOUCH_ZOOM_TRUCK)&&(this._truckInternal(t,n,!1,!1),this._isUserControllingTruck=!0),((this._state&F.SCREEN_PAN)===F.SCREEN_PAN||(this._state&F.TOUCH_SCREEN_PAN)===F.TOUCH_SCREEN_PAN||(this._state&F.TOUCH_DOLLY_SCREEN_PAN)===F.TOUCH_DOLLY_SCREEN_PAN||(this._state&F.TOUCH_ZOOM_SCREEN_PAN)===F.TOUCH_ZOOM_SCREEN_PAN)&&(this._truckInternal(t,n,!1,!0),this._isUserControllingTruck=!0),((this._state&F.OFFSET)===F.OFFSET||(this._state&F.TOUCH_OFFSET)===F.TOUCH_OFFSET||(this._state&F.TOUCH_DOLLY_OFFSET)===F.TOUCH_DOLLY_OFFSET||(this._state&F.TOUCH_ZOOM_OFFSET)===F.TOUCH_ZOOM_OFFSET)&&(this._truckInternal(t,n,!0,!1),this._isUserControllingOffset=!0),this.dispatchEvent({type:`control`})},m=()=>{ar(this._activePointers,W),i.copy(W),this._dragNeedsUpdate=!1,(this._activePointers.length===0||this._activePointers.length===1&&this._activePointers[0]===this._lockedPointer)&&(this._isDragging=!1),this._activePointers.length===0&&this._domElement&&(this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c),this.dispatchEvent({type:`controlend`}))};this.lockPointer=()=>{this._enabled&&this._domElement&&(this.cancel(),this._lockedPointer={pointerId:-1,clientX:0,clientY:0,deltaX:0,deltaY:0,mouseButton:null},this._activePointers.push(this._lockedPointer),this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c),this._domElement.requestPointerLock(),this._domElement.ownerDocument.addEventListener(`pointerlockchange`,h),this._domElement.ownerDocument.addEventListener(`pointerlockerror`,g),this._domElement.ownerDocument.addEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.addEventListener(`pointerup`,c),f())},this.unlockPointer=()=>{this._lockedPointer!==null&&(this._disposePointer(this._lockedPointer),this._lockedPointer=null),this._domElement?.ownerDocument.exitPointerLock(),this._domElement?.ownerDocument.removeEventListener(`pointerlockchange`,h),this._domElement?.ownerDocument.removeEventListener(`pointerlockerror`,g),this.cancel()};let h=()=>{this._domElement&&this._domElement.ownerDocument.pointerLockElement===this._domElement||this.unlockPointer()},g=()=>{this.unlockPointer()};this._addAllEventListeners=e=>{this._domElement=e,this._domElement.style.touchAction=`none`,this._domElement.style.userSelect=`none`,this._domElement.style.webkitUserSelect=`none`,this._domElement.addEventListener(`pointerdown`,o),this._domElement.addEventListener(`pointercancel`,c),this._domElement.addEventListener(`wheel`,u,{passive:!1}),this._domElement.addEventListener(`contextmenu`,d)},this._removeAllEventListeners=()=>{this._domElement&&(this._domElement.style.touchAction=``,this._domElement.style.userSelect=``,this._domElement.style.webkitUserSelect=``,this._domElement.removeEventListener(`pointerdown`,o),this._domElement.removeEventListener(`pointercancel`,c),this._domElement.removeEventListener(`wheel`,u,{passive:!1}),this._domElement.removeEventListener(`contextmenu`,d),this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c),this._domElement.ownerDocument.removeEventListener(`pointerlockchange`,h),this._domElement.ownerDocument.removeEventListener(`pointerlockerror`,g))},this.cancel=()=>{this._state!==F.NONE&&(this._state=F.NONE,this._activePointers.length=0,m())},n&&this.connect(n),this.update(0)}get camera(){return this._camera}set camera(e){this._camera=e,this.updateCameraUp(),this._camera.updateProjectionMatrix(),this._updateNearPlaneCorners(),this._needsUpdate=!0}get enabled(){return this._enabled}set enabled(e){this._enabled=e,this._domElement&&(e?(this._domElement.style.touchAction=`none`,this._domElement.style.userSelect=`none`,this._domElement.style.webkitUserSelect=`none`):(this.cancel(),this._domElement.style.touchAction=``,this._domElement.style.userSelect=``,this._domElement.style.webkitUserSelect=``))}get active(){return!this._hasRested}get currentAction(){return this._state}get distance(){return this._spherical.radius}set distance(e){(this._spherical.radius!==e||this._sphericalEnd.radius!==e)&&(this._spherical.radius=e,this._sphericalEnd.radius=e,this._needsUpdate=!0)}get azimuthAngle(){return this._spherical.theta}set azimuthAngle(e){(this._spherical.theta!==e||this._sphericalEnd.theta!==e)&&(this._spherical.theta=e,this._sphericalEnd.theta=e,this._needsUpdate=!0)}get polarAngle(){return this._spherical.phi}set polarAngle(e){(this._spherical.phi!==e||this._sphericalEnd.phi!==e)&&(this._spherical.phi=e,this._sphericalEnd.phi=e,this._needsUpdate=!0)}get boundaryEnclosesCamera(){return this._boundaryEnclosesCamera}set boundaryEnclosesCamera(e){this._boundaryEnclosesCamera=e,this._needsUpdate=!0}set interactiveArea(e){this._interactiveArea.width=C(e.width,0,1),this._interactiveArea.height=C(e.height,0,1),this._interactiveArea.x=C(e.x,0,1-this._interactiveArea.width),this._interactiveArea.y=C(e.y,0,1-this._interactiveArea.height)}addEventListener(e,t){super.addEventListener(e,t)}removeEventListener(e,t){super.removeEventListener(e,t)}rotate(e,t,n=!1){return this.rotateTo(this._sphericalEnd.theta+e,this._sphericalEnd.phi+t,n)}rotateAzimuthTo(e,t=!1){return this.rotateTo(e,this._sphericalEnd.phi,t)}rotatePolarTo(e,t=!1){return this.rotateTo(this._sphericalEnd.theta,e,t)}rotateTo(e,t,n=!1){this._isUserControllingRotate=!1;let r=C(e,this.minAzimuthAngle,this.maxAzimuthAngle),i=C(t,this.minPolarAngle,this.maxPolarAngle);this._sphericalEnd.theta=r,this._sphericalEnd.phi=i,this._sphericalEnd.makeSafe(),this._needsUpdate=!0,n||(this._spherical.theta=this._sphericalEnd.theta,this._spherical.phi=this._sphericalEnd.phi);let a=!n||H(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&H(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold);return this._createOnRestPromise(a)}dolly(e,t=!1){return this.dollyTo(this._sphericalEnd.radius-e,t)}dollyTo(e,t=!1){return this._isUserControllingDolly=!1,this._lastDollyDirection=I.NONE,this._changedDolly=0,this._dollyToNoClamp(C(e,this.minDistance,this.maxDistance),t)}_dollyToNoClamp(e,t=!1){let n=this._sphericalEnd.radius;if(this.colliderMeshes.length>=1){let t=this._collisionTest(),r=H(t,this._spherical.radius);if(!(n>e)&&r)return Promise.resolve();this._sphericalEnd.radius=Math.min(e,t)}else this._sphericalEnd.radius=e;this._needsUpdate=!0,t||(this._spherical.radius=this._sphericalEnd.radius);let r=!t||H(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(r)}dollyInFixed(e,t=!1){this._targetEnd.add(this._getCameraDirection(ni).multiplyScalar(e)),t||this._target.copy(this._targetEnd);let n=!t||H(this._target.x,this._targetEnd.x,this.restThreshold)&&H(this._target.y,this._targetEnd.y,this.restThreshold)&&H(this._target.z,this._targetEnd.z,this.restThreshold);return this._createOnRestPromise(n)}zoom(e,t=!1){return this.zoomTo(this._zoomEnd+e,t)}zoomTo(e,t=!1){this._isUserControllingZoom=!1,this._zoomEnd=C(e,this.minZoom,this.maxZoom),this._needsUpdate=!0,t||(this._zoom=this._zoomEnd);let n=!t||H(this._zoom,this._zoomEnd,this.restThreshold);return this._changedZoom=0,this._createOnRestPromise(n)}pan(e,t,n=!1){return console.warn("`pan` has been renamed to `truck`"),this.truck(e,t,n)}truck(e,t,n=!1){this._camera.updateMatrix(),J.setFromMatrixColumn(this._camera.matrix,0),Y.setFromMatrixColumn(this._camera.matrix,1),J.multiplyScalar(e),Y.multiplyScalar(-t);let r=G.copy(J).add(Y),i=K.copy(this._targetEnd).add(r);return this.moveTo(i.x,i.y,i.z,n)}forward(e,t=!1){G.setFromMatrixColumn(this._camera.matrix,0),G.crossVectors(this._camera.up,G),G.multiplyScalar(e);let n=K.copy(this._targetEnd).add(G);return this.moveTo(n.x,n.y,n.z,t)}elevate(e,t=!1){return G.copy(this._camera.up).multiplyScalar(e),this.moveTo(this._targetEnd.x+G.x,this._targetEnd.y+G.y,this._targetEnd.z+G.z,t)}moveTo(e,t,n,r=!1){this._isUserControllingTruck=!1;let i=G.set(e,t,n).sub(this._targetEnd);this._encloseToBoundary(this._targetEnd,i,this.boundaryFriction),this._needsUpdate=!0,r||this._target.copy(this._targetEnd);let a=!r||H(this._target.x,this._targetEnd.x,this.restThreshold)&&H(this._target.y,this._targetEnd.y,this.restThreshold)&&H(this._target.z,this._targetEnd.z,this.restThreshold);return this._createOnRestPromise(a)}lookInDirectionOf(e,t,n,r=!1){let i=G.set(e,t,n).sub(this._targetEnd).normalize().multiplyScalar(-this._sphericalEnd.radius).add(this._targetEnd);return this.setPosition(i.x,i.y,i.z,r)}fitToBox(e,t,{cover:n=!1,paddingLeft:r=0,paddingRight:i=0,paddingBottom:a=0,paddingTop:o=0}={}){let s=[],c=e.isBox3?Q.copy(e):Q.setFromObject(e);c.isEmpty()&&(console.warn(`camera-controls: fitTo() cannot be used with an empty box. Aborting`),Promise.resolve());let l=er(this._sphericalEnd.theta,ln),u=er(this._sphericalEnd.phi,ln);s.push(this.rotateTo(l,u,t));let d=G.setFromSpherical(this._sphericalEnd).normalize(),f=ci.setFromUnitVectors(d,ti),p=H(Math.abs(d.y),1);p&&f.multiply(li.setFromAxisAngle(ei,l)),f.multiply(this._yAxisUpSpaceInverse);let m=oi.makeEmpty();K.copy(c.min).applyQuaternion(f),m.expandByPoint(K),K.copy(c.min).setX(c.max.x).applyQuaternion(f),m.expandByPoint(K),K.copy(c.min).setY(c.max.y).applyQuaternion(f),m.expandByPoint(K),K.copy(c.max).setZ(c.min.z).applyQuaternion(f),m.expandByPoint(K),K.copy(c.min).setZ(c.max.z).applyQuaternion(f),m.expandByPoint(K),K.copy(c.max).setY(c.min.y).applyQuaternion(f),m.expandByPoint(K),K.copy(c.max).setX(c.min.x).applyQuaternion(f),m.expandByPoint(K),K.copy(c.max).applyQuaternion(f),m.expandByPoint(K),m.min.x-=r,m.min.y-=a,m.max.x+=i,m.max.y+=o,f.setFromUnitVectors(ti,d),p&&f.premultiply(li.invert()),f.premultiply(this._yAxisUpSpace);let h=m.getSize(G),g=m.getCenter(K).applyQuaternion(f);if(L(this._camera)){let e=this.getDistanceToFitBox(h.x,h.y,h.z,n);s.push(this.moveTo(g.x,g.y,g.z,t)),s.push(this.dollyTo(e,t)),s.push(this.setFocalOffset(0,0,0,t))}else if(R(this._camera)){let e=this._camera,r=e.right-e.left,i=e.top-e.bottom,a=n?Math.max(r/h.x,i/h.y):Math.min(r/h.x,i/h.y);s.push(this.moveTo(g.x,g.y,g.z,t)),s.push(this.zoomTo(a,t)),s.push(this.setFocalOffset(0,0,0,t))}return Promise.all(s)}fitToSphere(t,n){let r=[],i=`isObject3D`in t?e.createBoundingSphere(t,si):si.copy(t);if(r.push(this.moveTo(i.center.x,i.center.y,i.center.z,n)),L(this._camera)){let e=this.getDistanceToFitSphere(i.radius);r.push(this.dollyTo(e,n))}else if(R(this._camera)){let e=this._camera.right-this._camera.left,t=this._camera.top-this._camera.bottom,a=2*i.radius,o=Math.min(e/a,t/a);r.push(this.zoomTo(o,n))}return r.push(this.setFocalOffset(0,0,0,n)),Promise.all(r)}setLookAt(e,t,n,r,i,a,o=!1){this._isUserControllingRotate=!1,this._isUserControllingDolly=!1,this._isUserControllingTruck=!1,this._lastDollyDirection=I.NONE,this._changedDolly=0;let s=K.set(r,i,a),c=G.set(e,t,n);this._targetEnd.copy(s),this._sphericalEnd.setFromVector3(c.sub(s).applyQuaternion(this._yAxisUpSpace)),this._needsUpdate=!0,o||(this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd));let l=!o||H(this._target.x,this._targetEnd.x,this.restThreshold)&&H(this._target.y,this._targetEnd.y,this.restThreshold)&&H(this._target.z,this._targetEnd.z,this.restThreshold)&&H(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&H(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold)&&H(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(l)}lerp(e,t,n,r=!1){this._isUserControllingRotate=!1,this._isUserControllingDolly=!1,this._isUserControllingTruck=!1,this._lastDollyDirection=I.NONE,this._changedDolly=0;let i=G.set(...e.target);if(`spherical`in e)Z.set(...e.spherical);else{let t=K.set(...e.position);Z.setFromVector3(t.sub(i).applyQuaternion(this._yAxisUpSpace))}let a=q.set(...t.target);if(`spherical`in t)ai.set(...t.spherical);else{let e=K.set(...t.position);ai.setFromVector3(e.sub(a).applyQuaternion(this._yAxisUpSpace))}this._targetEnd.copy(i.lerp(a,n));let o=ai.theta-Z.theta,s=ai.phi-Z.phi,c=ai.radius-Z.radius;this._sphericalEnd.set(Z.radius+c*n,Z.phi+s*n,Z.theta+o*n),this._needsUpdate=!0,r||(this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd));let l=!r||H(this._target.x,this._targetEnd.x,this.restThreshold)&&H(this._target.y,this._targetEnd.y,this.restThreshold)&&H(this._target.z,this._targetEnd.z,this.restThreshold)&&H(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&H(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold)&&H(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(l)}lerpLookAt(e,t,n,r,i,a,o,s,c,l,u,d,f,p=!1){return this.lerp({position:[e,t,n],target:[r,i,a]},{position:[o,s,c],target:[l,u,d]},f,p)}setPosition(e,t,n,r=!1){return this.setLookAt(e,t,n,this._targetEnd.x,this._targetEnd.y,this._targetEnd.z,r)}setTarget(e,t,n,r=!1){let i=this.getPosition(G),a=this.setLookAt(i.x,i.y,i.z,e,t,n,r);return this._sphericalEnd.phi=C(this._sphericalEnd.phi,this.minPolarAngle,this.maxPolarAngle),a}setFocalOffset(e,t,n,r=!1){this._isUserControllingOffset=!1,this._focalOffsetEnd.set(e,t,n),this._needsUpdate=!0,r||this._focalOffset.copy(this._focalOffsetEnd);let i=!r||H(this._focalOffset.x,this._focalOffsetEnd.x,this.restThreshold)&&H(this._focalOffset.y,this._focalOffsetEnd.y,this.restThreshold)&&H(this._focalOffset.z,this._focalOffsetEnd.z,this.restThreshold);return this._createOnRestPromise(i)}setOrbitPoint(e,t,n){this._camera.updateMatrixWorld(),J.setFromMatrixColumn(this._camera.matrixWorldInverse,0),Y.setFromMatrixColumn(this._camera.matrixWorldInverse,1),X.setFromMatrixColumn(this._camera.matrixWorldInverse,2);let r=G.set(e,t,n),i=r.distanceTo(this._camera.position),a=r.sub(this._camera.position);J.multiplyScalar(a.x),Y.multiplyScalar(a.y),X.multiplyScalar(a.z),G.copy(J).add(Y).add(X),G.z+=i,this.dollyTo(i,!1),this.setFocalOffset(-G.x,G.y,-G.z,!1),this.moveTo(e,t,n,!1)}setBoundary(e){e?(this._boundary.copy(e),this._boundary.clampPoint(this._targetEnd,this._targetEnd)):(this._boundary.min.set(-1/0,-1/0,-1/0),this._boundary.max.set(1/0,1/0,1/0)),this._needsUpdate=!0}setViewport(e,t,n,r){e===null?this._viewport=null:(this._viewport=this._viewport||new U.Vector4,typeof e==`number`?this._viewport.set(e,t,n,r):this._viewport.copy(e))}getDistanceToFitBox(e,t,n,r=!1){if(or(this._camera,`getDistanceToFitBox`))return this._spherical.radius;let i=e/t,a=this._camera.getEffectiveFOV()*dn,o=this._camera.aspect;return((r?i>o:i<o)?t:e/o)*.5/Math.tan(a*.5)+n*.5}getDistanceToFitSphere(e){if(or(this._camera,`getDistanceToFitSphere`))return this._spherical.radius;let t=this._camera.getEffectiveFOV()*dn,n=Math.atan(Math.tan(t*.5)*this._camera.aspect)*2,r=1<this._camera.aspect?t:n;return e/Math.sin(r*.5)}getTarget(e,t=!0){return(e&&e.isVector3?e:new U.Vector3).copy(t?this._targetEnd:this._target)}getPosition(e,t=!0){return(e&&e.isVector3?e:new U.Vector3).setFromSpherical(t?this._sphericalEnd:this._spherical).applyQuaternion(this._yAxisUpSpaceInverse).add(t?this._targetEnd:this._target)}getSpherical(e,t=!0){return(e||new U.Spherical).copy(t?this._sphericalEnd:this._spherical)}getFocalOffset(e,t=!0){return(e&&e.isVector3?e:new U.Vector3).copy(t?this._focalOffsetEnd:this._focalOffset)}normalizeRotations(){return this._sphericalEnd.theta=(this._sphericalEnd.theta%z+z)%z,this._sphericalEnd.theta>Math.PI&&(this._sphericalEnd.theta-=z),this._spherical.theta+=z*Math.round((this._sphericalEnd.theta-this._spherical.theta)/z),this}stop(){this._focalOffset.copy(this._focalOffsetEnd),this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd),this._zoom=this._zoomEnd}reset(e=!1){if(!H(this._camera.up.x,this._cameraUp0.x)||!H(this._camera.up.y,this._cameraUp0.y)||!H(this._camera.up.z,this._cameraUp0.z)){this._camera.up.copy(this._cameraUp0);let e=this.getPosition(G);this.updateCameraUp(),this.setPosition(e.x,e.y,e.z)}let t=[this.setLookAt(this._position0.x,this._position0.y,this._position0.z,this._target0.x,this._target0.y,this._target0.z,e),this.setFocalOffset(this._focalOffset0.x,this._focalOffset0.y,this._focalOffset0.z,e),this.zoomTo(this._zoom0,e)];return Promise.all(t)}saveState(){this._cameraUp0.copy(this._camera.up),this.getTarget(this._target0),this.getPosition(this._position0),this._zoom0=this._zoom,this._focalOffset0.copy(this._focalOffset)}updateCameraUp(){this._yAxisUpSpace.setFromUnitVectors(this._camera.up,ei),this._yAxisUpSpaceInverse.copy(this._yAxisUpSpace).invert()}applyCameraUp(){let e=G.subVectors(this._target,this._camera.position).normalize(),t=K.crossVectors(e,this._camera.up);this._camera.up.crossVectors(t,e).normalize(),this._camera.updateMatrixWorld();let n=this.getPosition(G);this.updateCameraUp(),this.setPosition(n.x,n.y,n.z)}update(e){let t=this._sphericalEnd.theta-this._spherical.theta,n=this._sphericalEnd.phi-this._spherical.phi,r=this._sphericalEnd.radius-this._spherical.radius,i=ri.subVectors(this._targetEnd,this._target),a=ii.subVectors(this._focalOffsetEnd,this._focalOffset),o=this._zoomEnd-this._zoom;if(V(t))this._thetaVelocity.value=0,this._spherical.theta=this._sphericalEnd.theta;else{let t=this._isUserControllingRotate?this.draggingSmoothTime:this.smoothTime;this._spherical.theta=rr(this._spherical.theta,this._sphericalEnd.theta,this._thetaVelocity,t,1/0,e),this._needsUpdate=!0}if(V(n))this._phiVelocity.value=0,this._spherical.phi=this._sphericalEnd.phi;else{let t=this._isUserControllingRotate?this.draggingSmoothTime:this.smoothTime;this._spherical.phi=rr(this._spherical.phi,this._sphericalEnd.phi,this._phiVelocity,t,1/0,e),this._needsUpdate=!0}if(V(r))this._radiusVelocity.value=0,this._spherical.radius=this._sphericalEnd.radius;else{let t=this._isUserControllingDolly?this.draggingSmoothTime:this.smoothTime;this._spherical.radius=rr(this._spherical.radius,this._sphericalEnd.radius,this._radiusVelocity,t,this.maxSpeed,e),this._needsUpdate=!0}if(V(i.x)&&V(i.y)&&V(i.z))this._targetVelocity.set(0,0,0),this._target.copy(this._targetEnd);else{let t=this._isUserControllingTruck?this.draggingSmoothTime:this.smoothTime;ir(this._target,this._targetEnd,this._targetVelocity,t,this.maxSpeed,e,this._target),this._needsUpdate=!0}if(V(a.x)&&V(a.y)&&V(a.z))this._focalOffsetVelocity.set(0,0,0),this._focalOffset.copy(this._focalOffsetEnd);else{let t=this._isUserControllingOffset?this.draggingSmoothTime:this.smoothTime;ir(this._focalOffset,this._focalOffsetEnd,this._focalOffsetVelocity,t,this.maxSpeed,e,this._focalOffset),this._needsUpdate=!0}if(V(o))this._zoomVelocity.value=0,this._zoom=this._zoomEnd;else{let t=this._isUserControllingZoom?this.draggingSmoothTime:this.smoothTime;this._zoom=rr(this._zoom,this._zoomEnd,this._zoomVelocity,t,1/0,e)}if(this.dollyToCursor){if(L(this._camera)&&this._changedDolly!==0){let e=this._spherical.radius-this._lastDistance,t=this._camera,n=this._getCameraDirection(ni),r=G.copy(n).cross(t.up).normalize();r.lengthSq()===0&&(r.x=1);let i=K.crossVectors(r,n),a=this._sphericalEnd.radius*Math.tan(t.getEffectiveFOV()*dn*.5),o=(this._sphericalEnd.radius-e-this._sphericalEnd.radius)/this._sphericalEnd.radius,s=q.copy(this._targetEnd).add(r.multiplyScalar(this._dollyControlCoord.x*a*t.aspect)).add(i.multiplyScalar(this._dollyControlCoord.y*a)),c=G.copy(this._targetEnd).lerp(s,o),l=this._lastDollyDirection===I.IN&&this._spherical.radius<=this.minDistance,u=this._lastDollyDirection===I.OUT&&this.maxDistance<=this._spherical.radius;if(this.infinityDolly&&(l||u)){this._sphericalEnd.radius-=e,this._spherical.radius-=e;let t=K.copy(n).multiplyScalar(-e);c.add(t)}this._boundary.clampPoint(c,c);let d=K.subVectors(c,this._targetEnd);this._targetEnd.copy(c),this._target.add(d),this._changedDolly-=e,V(this._changedDolly)&&(this._changedDolly=0)}else if(R(this._camera)&&this._changedZoom!==0){let e=this._zoom-this._lastZoom,t=this._camera,n=G.set(this._dollyControlCoord.x,this._dollyControlCoord.y,(t.near+t.far)/(t.near-t.far)).unproject(t),r=K.set(0,0,-1).applyQuaternion(t.quaternion),i=q.copy(n).add(r.multiplyScalar(-n.dot(t.up))),a=-(this._zoom-e-this._zoom)/this._zoom,o=this._getCameraDirection(ni),s=this._targetEnd.dot(o),c=G.copy(this._targetEnd).lerp(i,a),l=c.dot(o),u=o.multiplyScalar(l-s);c.sub(u),this._boundary.clampPoint(c,c);let d=K.subVectors(c,this._targetEnd);this._targetEnd.copy(c),this._target.add(d),this._changedZoom-=e,V(this._changedZoom)&&(this._changedZoom=0)}}this._camera.zoom!==this._zoom&&(this._camera.zoom=this._zoom,this._camera.updateProjectionMatrix(),this._updateNearPlaneCorners(),this._needsUpdate=!0),this._dragNeedsUpdate=!0;let s=this._collisionTest();this._spherical.radius=Math.min(this._spherical.radius,s),this._spherical.makeSafe(),this._camera.position.setFromSpherical(this._spherical).applyQuaternion(this._yAxisUpSpaceInverse).add(this._target),this._camera.lookAt(this._target),V(this._focalOffset.x)&&V(this._focalOffset.y)&&V(this._focalOffset.z)||(this._camera.matrix.compose(this._camera.position,this._camera.quaternion,this._camera.scale),J.setFromMatrixColumn(this._camera.matrix,0),Y.setFromMatrixColumn(this._camera.matrix,1),X.setFromMatrixColumn(this._camera.matrix,2),J.multiplyScalar(this._focalOffset.x),Y.multiplyScalar(-this._focalOffset.y),X.multiplyScalar(this._focalOffset.z),G.copy(J).add(Y).add(X),this._camera.position.add(G),this._camera.updateMatrixWorld()),this._boundaryEnclosesCamera&&this._encloseToBoundary(this._camera.position.copy(this._target),G.setFromSpherical(this._spherical).applyQuaternion(this._yAxisUpSpaceInverse),1);let c=this._needsUpdate;return c&&!this._updatedLastTime?(this._hasRested=!1,this.dispatchEvent({type:`wake`}),this.dispatchEvent({type:`update`})):c?(this.dispatchEvent({type:`update`}),V(t,this.restThreshold)&&V(n,this.restThreshold)&&V(r,this.restThreshold)&&V(i.x,this.restThreshold)&&V(i.y,this.restThreshold)&&V(i.z,this.restThreshold)&&V(a.x,this.restThreshold)&&V(a.y,this.restThreshold)&&V(a.z,this.restThreshold)&&V(o,this.restThreshold)&&!this._hasRested&&(this._hasRested=!0,this.dispatchEvent({type:`rest`}))):!c&&this._updatedLastTime&&this.dispatchEvent({type:`sleep`}),this._lastDistance=this._spherical.radius,this._lastZoom=this._zoom,this._updatedLastTime=c,this._needsUpdate=!1,c}toJSON(){return JSON.stringify({enabled:this._enabled,minDistance:this.minDistance,maxDistance:tr(this.maxDistance),minZoom:this.minZoom,maxZoom:tr(this.maxZoom),minPolarAngle:this.minPolarAngle,maxPolarAngle:tr(this.maxPolarAngle),minAzimuthAngle:tr(this.minAzimuthAngle),maxAzimuthAngle:tr(this.maxAzimuthAngle),smoothTime:this.smoothTime,draggingSmoothTime:this.draggingSmoothTime,dollySpeed:this.dollySpeed,truckSpeed:this.truckSpeed,dollyToCursor:this.dollyToCursor,target:this._targetEnd.toArray(),position:G.setFromSpherical(this._sphericalEnd).add(this._targetEnd).toArray(),zoom:this._zoomEnd,focalOffset:this._focalOffsetEnd.toArray(),target0:this._target0.toArray(),position0:this._position0.toArray(),zoom0:this._zoom0,focalOffset0:this._focalOffset0.toArray()})}fromJSON(e,t=!1){let n=JSON.parse(e);this.enabled=n.enabled,this.minDistance=n.minDistance,this.maxDistance=nr(n.maxDistance),this.minZoom=n.minZoom,this.maxZoom=nr(n.maxZoom),this.minPolarAngle=n.minPolarAngle,this.maxPolarAngle=nr(n.maxPolarAngle),this.minAzimuthAngle=nr(n.minAzimuthAngle),this.maxAzimuthAngle=nr(n.maxAzimuthAngle),this.smoothTime=n.smoothTime,this.draggingSmoothTime=n.draggingSmoothTime,this.dollySpeed=n.dollySpeed,this.truckSpeed=n.truckSpeed,this.dollyToCursor=n.dollyToCursor,this._target0.fromArray(n.target0),this._position0.fromArray(n.position0),this._zoom0=n.zoom0,this._focalOffset0.fromArray(n.focalOffset0),this.moveTo(n.target[0],n.target[1],n.target[2],t),Z.setFromVector3(G.fromArray(n.position).sub(this._targetEnd).applyQuaternion(this._yAxisUpSpace)),this.rotateTo(Z.theta,Z.phi,t),this.dollyTo(Z.radius,t),this.zoomTo(n.zoom,t),this.setFocalOffset(n.focalOffset[0],n.focalOffset[1],n.focalOffset[2],t),this._needsUpdate=!0}connect(e){this._domElement?console.warn(`camera-controls is already connected.`):(e.setAttribute(`data-camera-controls-version`,cr),this._addAllEventListeners(e),this._getClientRect(this._elementRect))}disconnect(){this.cancel(),this._removeAllEventListeners(),this._domElement&&=(this._domElement.removeAttribute(`data-camera-controls-version`),void 0)}dispose(){this.removeAllEventListeners(),this.disconnect()}_getTargetDirection(e){return e.setFromSpherical(this._spherical).divideScalar(this._spherical.radius).applyQuaternion(this._yAxisUpSpaceInverse)}_getCameraDirection(e){return this._getTargetDirection(e).negate()}_findPointerById(e){return this._activePointers.find(t=>t.pointerId===e)}_findPointerByMouseButton(e){return this._activePointers.find(t=>t.mouseButton===e)}_disposePointer(e){this._activePointers.splice(this._activePointers.indexOf(e),1)}_encloseToBoundary(e,t,n){let r=t.lengthSq();if(r===0)return e;let i=K.copy(t).add(e),a=this._boundary.clampPoint(i,q).sub(i),o=a.lengthSq();if(o===0)return e.add(t);if(o===r)return e;if(n===0)return e.add(t).add(a);{let r=1+n*o/t.dot(a);return e.add(K.copy(t).multiplyScalar(r)).add(a.multiplyScalar(1-n))}}_updateNearPlaneCorners(){if(L(this._camera)){let e=this._camera,t=e.near,n=e.getEffectiveFOV()*dn,r=Math.tan(n*.5)*t,i=r*e.aspect;this._nearPlaneCorners[0].set(-i,-r,0),this._nearPlaneCorners[1].set(i,-r,0),this._nearPlaneCorners[2].set(i,r,0),this._nearPlaneCorners[3].set(-i,r,0)}else if(R(this._camera)){let e=this._camera,t=1/e.zoom,n=e.left*t,r=e.right*t,i=e.top*t,a=e.bottom*t;this._nearPlaneCorners[0].set(n,i,0),this._nearPlaneCorners[1].set(r,i,0),this._nearPlaneCorners[2].set(r,a,0),this._nearPlaneCorners[3].set(n,a,0)}}_truckInternal=(e,t,n,r)=>{let i,a;if(L(this._camera)){let n=G.copy(this._camera.position).sub(this._target),r=this._camera.getEffectiveFOV()*dn,o=n.length()*Math.tan(r*.5);i=this.truckSpeed*e*o/this._elementRect.height,a=this.truckSpeed*t*o/this._elementRect.height}else if(R(this._camera)){let n=this._camera;i=this.truckSpeed*e*(n.right-n.left)/n.zoom/this._elementRect.width,a=this.truckSpeed*t*(n.top-n.bottom)/n.zoom/this._elementRect.height}else return;r?(n?this.setFocalOffset(this._focalOffsetEnd.x+i,this._focalOffsetEnd.y,this._focalOffsetEnd.z,!0):this.truck(i,0,!0),this.forward(-a,!0)):n?this.setFocalOffset(this._focalOffsetEnd.x+i,this._focalOffsetEnd.y+a,this._focalOffsetEnd.z,!0):this.truck(i,a,!0)};_rotateInternal=(e,t)=>{let n=z*this.azimuthRotateSpeed*e/this._elementRect.height,r=z*this.polarRotateSpeed*t/this._elementRect.height;this.rotate(n,r,!0)};_dollyInternal=(e,t,n)=>{let r=.95**(-e*this.dollySpeed),i=this._sphericalEnd.radius,a=this._sphericalEnd.radius*r,o=C(a,this.minDistance,this.maxDistance),s=o-a;this.infinityDolly&&this.dollyToCursor?this._dollyToNoClamp(a,!0):(this.infinityDolly&&!this.dollyToCursor&&this.dollyInFixed(s,!0),this._dollyToNoClamp(o,!0)),this.dollyToCursor&&(this._changedDolly+=(this.infinityDolly?a:o)-i,this._dollyControlCoord.set(t,n)),this._lastDollyDirection=Math.sign(-e)};_zoomInternal=(e,t,n)=>{let r=.95**(e*this.dollySpeed),i=this._zoom,a=this._zoom*r;this.zoomTo(a,!0),this.dollyToCursor&&(this._changedZoom+=a-i,this._dollyControlCoord.set(t,n))};_collisionTest(){let e=1/0;if(!(this.colliderMeshes.length>=1)||or(this._camera,`_collisionTest`))return e;let t=this._getTargetDirection(ni);ui.lookAt(dr,t,this._camera.up);for(let n=0;n<4;n++){let r=K.copy(this._nearPlaneCorners[n]);r.applyMatrix4(ui);let i=q.addVectors(this._target,r);di.set(i,t),di.far=this._spherical.radius+1;let a=di.intersectObjects(this.colliderMeshes);a.length!==0&&a[0].distance<e&&(e=a[0].distance)}return e}_getClientRect(e){if(!this._domElement)return;let t=this._domElement.getBoundingClientRect();return e.x=t.left,e.y=t.top,this._viewport?(e.x+=this._viewport.x,e.y+=t.height-this._viewport.w-this._viewport.y,e.width=this._viewport.z,e.height=this._viewport.w):(e.width=t.width,e.height=t.height),e}_createOnRestPromise(e){return e?Promise.resolve():(this._hasRested=!1,this.dispatchEvent({type:`transitionstart`}),new Promise(e=>{let t=()=>{this.removeEventListener(`rest`,t),e()};this.addEventListener(`rest`,t)}))}_addAllEventListeners(e){}_removeAllEventListeners(){}get dampingFactor(){return console.warn(`.dampingFactor has been deprecated. use smoothTime (in seconds) instead.`),0}set dampingFactor(e){console.warn(`.dampingFactor has been deprecated. use smoothTime (in seconds) instead.`)}get draggingDampingFactor(){return console.warn(`.draggingDampingFactor has been deprecated. use draggingSmoothTime (in seconds) instead.`),0}set draggingDampingFactor(e){console.warn(`.draggingDampingFactor has been deprecated. use draggingSmoothTime (in seconds) instead.`)}static createBoundingSphere(e,t=new U.Sphere){let n=t,r=n.center;Q.makeEmpty(),e.traverseVisible(e=>{e.isMesh&&Q.expandByObject(e)}),Q.getCenter(r);let i=0;return e.traverseVisible(e=>{if(!e.isMesh)return;let t=e;if(!t.geometry)return;let n=t.geometry.clone();n.applyMatrix4(t.matrixWorld);let a=n.attributes.position;for(let e=0,t=a.count;e<t;e++)G.fromBufferAttribute(a,e),i=Math.max(i,r.distanceToSquared(G))}),n.radius=Math.sqrt(i),n}},ta=M.forwardRef((e,t)=>{let{impl:n,camera:r,domElement:i,makeDefault:a,onControlStart:o,onControl:f,onControlEnd:p,onTransitionStart:m,onUpdate:h,onWake:v,onRest:ee,onSleep:ie,onStart:ae,onEnd:oe,onChange:x,regress:se,...ce}=e,B=n??ea;M.useMemo(()=>{let e={Box3:c,MathUtils:{clamp:re.clamp},Matrix4:s,Quaternion:y,Raycaster:ne,Sphere:te,Spherical:g,Vector2:_,Vector3:b,Vector4:S};B.install({THREE:e}),l({CameraControlsImpl:B})},[B]);let le=d(e=>e.camera),ue=d(e=>e.gl),et=d(e=>e.invalidate),tt=d(e=>e.events),nt=d(e=>e.setEvents),rt=d(e=>e.set),it=d(e=>e.get),at=d(e=>e.performance),ot=r||le,st=i||tt.connected||ue.domElement,w=M.useMemo(()=>new B(ot),[B,ot]);return u((e,t)=>{w.update(t)},-1),M.useEffect(()=>(w.connect(st),()=>void w.disconnect()),[st,w]),M.useEffect(()=>{function e(){et(),se&&at.regress()}let t=t=>{e(),o?.(t),ae?.(t)},n=t=>{e(),f?.(t),x?.(t)},r=e=>{p?.(e),oe?.(e)},i=t=>{e(),m?.(t),x?.(t)},a=t=>{e(),h?.(t),x?.(t)},s=t=>{e(),v?.(t),x?.(t)},c=e=>{ee?.(e)},l=e=>{ie?.(e)};return w.addEventListener(`controlstart`,t),w.addEventListener(`control`,n),w.addEventListener(`controlend`,r),w.addEventListener(`transitionstart`,i),w.addEventListener(`update`,a),w.addEventListener(`wake`,s),w.addEventListener(`rest`,c),w.addEventListener(`sleep`,l),()=>{w.removeEventListener(`controlstart`,t),w.removeEventListener(`control`,n),w.removeEventListener(`controlend`,r),w.removeEventListener(`transitionstart`,i),w.removeEventListener(`update`,a),w.removeEventListener(`wake`,s),w.removeEventListener(`rest`,c),w.removeEventListener(`sleep`,l)}},[w,et,nt,se,at,o,f,p,m,h,v,ee,ie,x,ae,oe]),M.useEffect(()=>{if(a){let e=it().controls;return rt({controls:w}),()=>rt({controls:e})}},[a,w]),M.createElement(`primitive`,de({ref:t,object:w},ce))}),na=class extends ae{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
      uniform float time;
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
        gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + sin(time + 100.0));
        gl_Position = projectionMatrix * mvPosition;
      }`,fragmentShader:`
      uniform sampler2D pointTexture;
      uniform float fade;
      varying vec3 vColor;
      void main() {
        float opacity = 1.0;
        if (fade == 1.0) {
          float d = distance(gl_PointCoord, vec2(0.5, 0.5));
          opacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
        }
        gl_FragColor = vec4(vColor, opacity);

        #include <tonemapping_fragment>
	      #include <${cn>=154?`colorspace_fragment`:`encodings_fragment`}>
      }`})}},ra=e=>new b().setFromSpherical(new g(e,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),ia=M.forwardRef(({radius:e=100,depth:t=50,count:n=5e3,saturation:r=0,factor:i=4,fade:a=!1,speed:o=1},s)=>{let c=M.useRef(null),[l,d,f]=M.useMemo(()=>{let a=[],o=[],s=Array.from({length:n},()=>(.5+.5*Math.random())*i),c=new B,l=e+t,u=t/n;for(let e=0;e<n;e++)l-=u*Math.random(),a.push(...ra(l).toArray()),c.setHSL(e/n,r,.9),o.push(c.r,c.g,c.b);return[new Float32Array(a),new Float32Array(o),new Float32Array(s)]},[n,t,i,e,r]);u(e=>c.current&&(c.current.uniforms.time.value=e.clock.elapsedTime*o));let[p]=M.useState(()=>new na);return M.createElement(`points`,{ref:s},M.createElement(`bufferGeometry`,null,M.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[l,3]}),M.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[d,3]}),M.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[f,1]})),M.createElement(`primitive`,{ref:c,object:p,attach:`material`,blending:2,"uniforms-fade-value":a,depthWrite:!1,transparent:!0,vertexColors:!0}))}),$=e();function aa({children:e,...t}){let n=N.useContext(oe);t={...n,...t},t.transition=ue(t.transition,n.transition),t.isStatic=i(()=>t.isStatic);let r=N.useMemo(()=>t,[JSON.stringify(t.transition),t.transformPagePoint,t.reducedMotion,t.skipAnimations,t.isValidProp]);return $.jsx(oe.Provider,{value:r,children:e})}var oa=(e,t)=>`${e.page}#/lesson/${t}`,sa=e=>e.units.reduce((e,t)=>e+t.lessons.length,0);function ca(e,t,n=20){let r=t.trim().toLowerCase();if(r.length<2)return[];let i=r.split(/\s+/),a=[],o=[];for(let t of e.courses)for(let e of t.units)for(let n of e.lessons){let s=n[1].toLowerCase();i.every(e=>s.includes(e))&&(s.startsWith(r)?a:o).push({course:t,unit:e,lesson:n})}return[...a,...o].slice(0,n)}function la({data:e,dim:t}){let n=N.useMemo(()=>{let t=[],n=[],r=new B;for(let i of e.courses){r.set(e.fields[i.field].colour);let a=0;for(let e of i.units)for(let o=0;o<e.lessons.length;o++,a++){let e=a*2.399963,o=1.2+Math.sqrt(a)*.16;t.push(i.p[0]+o*Math.cos(e),i.p[1]+Math.sin(a*12.9898)*.45,i.p[2]+o*Math.sin(e)),n.push(r.r,r.g,r.b)}}let i=new ce;return i.setAttribute(`position`,new p(t,3)),i.setAttribute(`color`,new p(n,3)),i},[e]);return $.jsx(`points`,{geometry:n,children:$.jsx(`pointsMaterial`,{size:.11,vertexColors:!0,transparent:!0,opacity:t?.18:.75,depthWrite:!1,blending:2})})}var ua={vertex:`varying vec3 vN; varying vec3 vV;
    void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,fragment:`uniform vec3 uColour; uniform float uGlow; varying vec3 vN; varying vec3 vV;
    void main() { float f = max(dot(normalize(vN), normalize(vV)), 0.0); gl_FragColor = vec4(mix(uColour, vec3(1.0), pow(f, 6.0) * 0.7), pow(f, 1.6) * uGlow); }`};function da({course:e,colour:t,active:n,faded:r,unit:i,still:a,onCourse:o,onUnit:s}){let c=N.useRef(null),[l,f]=N.useState(!1),p=N.useMemo(()=>({uColour:{value:new B(t)},uGlow:{value:1}}),[t]),m=N.useRef(null),h=d(e=>e.size.width<640);return N.useEffect(()=>{m.current&&(m.current.uniforms.uGlow.value=r?.22:1)},[r]),u((e,t)=>{c.current&&!a&&!n&&(c.current.rotation.y+=t*.08)}),N.useEffect(()=>(document.body.style.cursor=l?`pointer`:``,()=>{document.body.style.cursor=``}),[l]),$.jsxs(`group`,{position:e.p,children:[$.jsxs(`mesh`,{scale:l||n?1.35:1,onClick:t=>{t.stopPropagation(),o(e)},onPointerOver:e=>{e.stopPropagation(),f(!0)},onPointerOut:()=>f(!1),children:[$.jsx(`sphereGeometry`,{args:[1.05,32,32]}),$.jsx(`shaderMaterial`,{ref:m,uniforms:p,vertexShader:ua.vertex,fragmentShader:ua.fragment,transparent:!0,depthWrite:!1})]}),$.jsx(et,{position:[0,-1.7,0],center:!0,zIndexRange:[10,0],style:{pointerEvents:`none`},children:$.jsx(`span`,{"aria-hidden":`true`,className:`whitespace-nowrap text-[11px] font-semibold text-white/85 [text-shadow:0_1px_8px_#000] ${r||h&&!n?`invisible`:``}`,children:e.name})}),$.jsx(`group`,{ref:c,children:n&&e.units.map((e,n)=>$.jsxs(`group`,{children:[$.jsx(sn,{points:[[0,0,0],e.p],color:t,transparent:!0,opacity:e.id===i?.9:.22,lineWidth:e.id===i?2:1}),$.jsxs(`mesh`,{position:e.p,onClick:t=>{t.stopPropagation(),s(e.id)},children:[$.jsx(`icosahedronGeometry`,{args:[e.id===i?.34:.22,1]}),$.jsx(`meshBasicMaterial`,{color:e.id===i?`#ffffff`:t,wireframe:e.id!==i})]}),$.jsx(et,{position:e.p,center:!0,zIndexRange:[20,0],children:$.jsx(`button`,{type:`button`,onClick:()=>s(e.id),"aria-label":`Unit ${n+1}: ${e.title}`,className:`h-5 min-w-5 -translate-y-4 rounded-full bg-black/60 px-1.5 text-[10px] text-white/90`,children:n+1})})]},e.id))})]})}function eo({data:e,course:t,unit:n,still:r,onCourse:i,onUnit:a}){let o=N.useRef(null),s=d(e=>e.size.width<640);return N.useEffect(()=>{let e=o.current;if(!e)return;if(!t){e.setLookAt(s?0:9,s?95:60,s?120:76,s?0:9,0,0,!r);return}let[n,i,a]=t.p,c=s?24:15,l=s?i-5:i,u=s?n:n+3;e.setLookAt(u,l+c*.65,a+c,u,l,a,!r)},[t,s,r]),$.jsxs($.Fragment,{children:[$.jsx(`color`,{attach:`background`,args:[`#05060f`]}),$.jsx(ia,{radius:260,depth:60,count:2500,factor:6,saturation:0,fade:!0,speed:r?0:.6}),$.jsx(la,{data:e,dim:!!t}),e.courses.map(o=>$.jsx(da,{course:o,colour:e.fields[o.field].colour,active:t?.slug===o.slug,faded:!!t&&t.slug!==o.slug,unit:n,still:r,onCourse:i,onUnit:a},o.slug)),$.jsx(ta,{ref:o,makeDefault:!0,minDistance:6,maxDistance:220,smoothTime:.55})]})}var to=()=>{let[e=``,t=``]=location.hash.slice(1).split(`/`);return{slug:e,unit:t}};function no(){let[e,t]=N.useState(null),[n,r]=N.useState(!1),[i,a]=N.useState({slug:``,unit:``}),[o,s]=N.useState(``),c=ie(),l=()=>{r(!1),fetch(`${`/universe/`.replace(/\/?$/,`/`)}data/universe.json`).then(e=>{if(!e.ok)throw Error();return e.json()}).then(t,()=>r(!0))};N.useEffect(()=>{l();let e=()=>a(to());return e(),addEventListener(`hashchange`,e),()=>removeEventListener(`hashchange`,e)},[]);let u=e?.courses.find(e=>e.slug===i.slug)??null,d=u?.units.find(e=>e.id===i.unit)??null,f=N.useMemo(()=>e?ca(e,o):[],[e,o]),p=(e,t=``)=>{location.hash=t?`${e}/${t}`:e,s(``)},m=e=>p(e.slug);if(!e)return $.jsx(`div`,{role:`status`,className:`grid h-full place-items-center text-white/70`,children:n?$.jsxs(`p`,{children:[`The universe didn't load. Check your connection. `,$.jsx(`button`,{type:`button`,onClick:l,className:`underline`,children:`Try again`})]}):$.jsx(`p`,{children:`Mapping every lesson…`})});let h=e.courses.reduce((e,t)=>e+sa(t),0);return $.jsxs(aa,{reducedMotion:`user`,children:[$.jsx(se,{label:`A 3D map of ${e.courses.length} Gradify courses. The same courses are listed in the panel.`,camera:{position:[0,150,190],fov:50},onPointerMissed:()=>{},children:$.jsx(eo,{data:e,course:u,unit:d?.id??null,still:c,onCourse:m,onUnit:e=>u&&p(u.slug,e)})}),$.jsxs(ee.aside,{initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{type:`spring`,damping:26,stiffness:220},className:`glass absolute inset-x-2 bottom-2 z-20 flex max-h-[48dvh] flex-col overflow-hidden sm:inset-x-auto sm:right-3 sm:top-18 sm:bottom-3 sm:max-h-none sm:w-96`,"aria-label":`Courses and lessons`,children:[$.jsx(`div`,{className:`p-3`,children:$.jsx(`input`,{type:`search`,value:o,onChange:e=>s(e.target.value),placeholder:`Search ${h.toLocaleString(`en-GB`)} lessons`,"aria-label":`Search every lesson`,className:`w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-sm placeholder:text-white/50`})}),$.jsx(`div`,{className:`min-h-0 flex-1 overflow-y-auto px-3 pb-3`,"aria-live":`polite`,children:o.trim().length>=2?f.length?$.jsx(`ul`,{className:`space-y-1`,children:f.map(e=>$.jsx(`li`,{children:$.jsxs(`a`,{href:oa(e.course,e.lesson[0]),className:`block rounded-xl px-3 py-2 hover:bg-white/10`,children:[$.jsx(`span`,{className:`block text-sm`,children:e.lesson[1]}),$.jsxs(`span`,{className:`block text-xs text-white/55`,children:[e.course.name,` · `,e.unit.title]})]})},`${e.course.slug}/${e.lesson[0]}`))}):$.jsxs(`p`,{className:`px-1 text-sm text-white/60`,children:[`No lesson title matches “`,o,`”. Try a single key word.`]}):$.jsx(le,{mode:`wait`,initial:!1,children:$.jsx(ee.div,{initial:{opacity:0,x:18},animate:{opacity:1,x:0},exit:{opacity:0,x:-18},transition:{duration:.18},children:u?d?$.jsxs($.Fragment,{children:[$.jsxs(`button`,{type:`button`,onClick:()=>p(u.slug),className:`text-xs text-white/60 hover:text-white`,children:[`← `,u.name]}),$.jsx(`h1`,{className:`mt-1 mb-3 text-xl font-bold tracking-tight`,children:d.title}),$.jsx(`ul`,{className:`space-y-0.5`,children:d.lessons.map(([e,t])=>$.jsx(`li`,{children:$.jsx(`a`,{href:oa(u,e),className:`block rounded-xl px-3 py-2 text-sm hover:bg-white/10`,children:t})},e))})]}):$.jsxs($.Fragment,{children:[$.jsx(`button`,{type:`button`,onClick:()=>p(``),className:`text-xs text-white/60 hover:text-white`,children:`← All courses`}),$.jsx(`h1`,{className:`mt-1 text-2xl font-bold tracking-tight`,children:u.name}),$.jsxs(`p`,{className:`mb-3 text-sm text-white/60`,children:[u.units.length,` units · `,sa(u),` lessons · `,$.jsx(`a`,{className:`underline`,href:u.page,children:`Open the course`})]}),$.jsx(`ol`,{className:`space-y-1`,children:u.units.map((e,t)=>$.jsx(`li`,{children:$.jsxs(`button`,{type:`button`,onClick:()=>p(u.slug,e.id),className:`flex w-full items-baseline gap-3 rounded-xl px-3 py-2 text-left hover:bg-white/10`,children:[$.jsx(`span`,{className:`w-5 text-xs tabular-nums text-white/45`,children:t+1}),$.jsx(`span`,{className:`flex-1 text-sm`,children:e.title}),$.jsx(`span`,{className:`text-xs text-white/45`,children:e.lessons.length})]})},e.id))})]}):e.fields.map((t,n)=>$.jsxs(`section`,{className:`mb-4`,children:[$.jsxs(`h2`,{className:`mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60`,children:[$.jsx(`i`,{className:`size-2 rounded-full`,style:{background:t.colour}}),t.name]}),$.jsx(`div`,{className:`flex flex-wrap gap-1.5`,children:e.courses.filter(e=>e.field===n).map(e=>$.jsx(ee.button,{type:`button`,onClick:()=>m(e),whileHover:{y:-2},whileTap:{scale:.96},className:`rounded-xl border border-white/12 px-3 py-1.5 text-sm hover:bg-white/10`,children:e.name},e.slug))})]},t.name))},u?`${u.slug}/${d?.id??``}`:`all`)})})]}),!u&&$.jsxs(`div`,{className:`pointer-events-none absolute left-4 top-20 z-10 max-w-sm`,children:[$.jsx(`h1`,{className:`text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl`,children:`Everything you can learn, in one sky.`}),$.jsx(`p`,{className:`mt-2 text-sm text-white/65`,children:`Drag to look around. Pick a star to fly to its course.`})]})]})}export{no as default};