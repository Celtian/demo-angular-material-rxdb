import{$ as Wo,$n as g,$t as JC,A as $b,An as U$,Ar as zv,At as A$,B as PX,Bn as ZC,Bt as Dr,Cn as Qu,Cr as x$,Ct as wr,D as ti$1,Dn as Sw,Dr as ym,Dt as zn,Er as y,Et as zO,F as Fg,Fn as Wl,Gn as bb,Gt as G,Hn as _v,Ht as Em,I as IX,In as Wy,It as Cm,Jn as ea,Jt as H$,Kn as bm,Kt as Gl,L as Ki,Ln as Xe,Lt as Cs,M as $x,Mn as VC,Mt as Bl,N as Cp,O as za,On as Tt,Or as z,Ot as $,Pn as W,Qn as fr,Qt as Ip,R as Ko,Rn as Xf,Rt as De,S as jr,Sn as Qs,Sr as wt,St as wa,T as rr$1,Tn as S_,Tr as xo,Tt as ys,U as Rp,Ut as Eo,V as Pe,Vn as Zl,Vt as E_,W as SA,Wn as am,Wt as Fb,X as Ur,Xn as ee,Xt as Ht,Yn as eb,Yt as Hl,Z as Vd,Zn as fe,Zt as Im,_ as bn,_n as Pn,_r as um,_t as pn,an as Lv,ar as kv,at as fr$1,bn as Qd,br as wm,cr as mm,ct as hS,dn as Om,dr as pe,dt as iN,er as gm,et as a7,f as Ur$1,fn as Or,fr as ql,ft as jg,gn as PC,gr as ue,h as Zi,hn as P,hr as sf,i as ca,in as Ls,ir as kr,it as fn,j as $g,jn as Ul,jt as Ao,kn as Tw,kr as zl,kt as $l,ln as Ob,lr as mr,lt as hZ,mn as Ow,mr as rr,mt as ka,n as Rt,nn as Lm,nr as k,o as Ft,or as lm,ot as gn,pn as Ov,pr as rd,pt as jt,q as Tg,qt as Gv,r as bt,rn as Lo,rr as ko,rt as eN,sr as lp,st as gp,t as w,tn as KC,tr as jI,tt as bC,un as Oe,ur as nb,v as br,vn as Pv,vr as vI,wn as Rb,wr as xb,wt as xa,x as ha,xn as Qf,xt as vp,yn as Q,yr as we,yt as rI,zn as Xm,zt as Dm}from"./main-ISK4JIJF.js";import{n as qe,t as Oe$1}from"./chunk-DC_yw6dn.js";import{t as w$1}from"./chunk-BvRyTMKl.js";import{r as rt$1}from"./chunk-C8hYtnUd.js";var et=new y(`MAT_MENU_PANEL`);var Se=(()=>{class i{_isAnchor;_elementRef=g(Xe);_document=g(P);_focusMonitor=g(ka);_parentMenu=g(et,{optional:!0});_changeDetectorRef=g(Lo);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new W;_focused=new W;_highlighted=!1;_triggersSubmenu=!1;constructor(){g(E_).load(Tg),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function n(a,o){a&1&&(lp(),Ls(0,`svg`,2),mm(1,`polygon`,3),Bl())}return Ao({type:i,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(o,r){o&1&&Im(`click`,function(c){return r._checkDisabled(c)})(`mouseenter`,function(){return r._handleMouseEnter()}),o&2&&(ko(`role`,r.role)(`tabindex`,r._getTabIndex())(`aria-disabled`,r._getAriaDisabled())(`disabled`,r._getDisabled()),Qs(`mat-mdc-menu-item-highlighted`,r._highlighted)(`mat-mdc-menu-item-submenu-trigger`,r._triggersSubmenu)(`mat-mdc-menu-item-disabled`,r.disabled)(`mat-mdc-menu-item-disabled-interactive`,r.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,rd],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,rd],disableRipple:[2,`disableRipple`,`disableRipple`,rd]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(o,r){o&1&&(Gl(e),Wl(0),Ls(1,`span`,0),Wl(2,1),Bl(),mm(3,`div`,1),PC(4,n,2,0,`svg`,2)),o&2&&(jI(3),gm(`matRippleDisabled`,r.disableRipple||r.disabled)(`matRippleTrigger`,r._getHostElement()),jI(),VC(r._triggersSubmenu?4:-1))},dependencies:[rI],encapsulation:2})})()}return i})();var Di=new y(`MatMenuContent`);var Ri=new y(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var Ze=`_mat-menu-enter`;var ze=`_mat-menu-exit`;var be=(()=>{class i{_elementRef=g(Xe);_changeDetectorRef=g(Lo);_injector=g(ee);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=pn();_allItems;_directDescendantItems=new Cs;_classList={};_panelAnimationState=`void`;_animationDone=new W;_isAnimating=rr(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,n=k({},this._classList);t&&t.length&&t.split(` `).forEach(a=>{n[a]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(a=>{n[a]=!0}),this._elementRef.nativeElement.className=``),this._classList=n}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new Oe;close=this.closed;panelId=g(fn).getId(`mat-menu-panel-`);constructor(){let e=g(Ri);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Vd(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(zv(this._directDescendantItems),Pn(e=>Lv(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let n=e.toArray(),a=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[a]&&!n[a].disabled?t.setActiveItem(a):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(zv(this._directDescendantItems),Pn(t=>Lv(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:Ur(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&n.setFocusOrigin(`keyboard`),n.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=vI(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=G(k({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===ze;(t||e===Ze)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===Ze||e===ze)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(ze),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?Ze:ze)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(zv(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`*`];function t(n,a){if(n&1){let o=ZC();Hl(0,`div`,0),wm(`click`,function(){Qf(o);let s=KC();return Xf(s.closed.emit(`click`))})(`animationstart`,function(s){Qf(o);let c=KC();return Xf(c._onAnimationStart(s.animationName))})(`animationend`,function(s){Qf(o);let c=KC();return Xf(c._onAnimationDone(s.animationName))})(`animationcancel`,function(s){Qf(o);let c=KC();return Xf(c._onAnimationDone(s.animationName))}),Hl(1,`div`,1),Wl(2),Ul()()}if(n&2){let o=KC();ql(o._classList),Qs(`mat-menu-panel-animations-disabled`,o._animationsDisabled)(`mat-menu-panel-exit-animation`,o._panelAnimationState===`void`)(`mat-menu-panel-animating`,o._isAnimating()),Em(`id`,o.panelId),ko(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,o.ariaLabelledby||null)(`aria-describedby`,o.ariaDescribedby||null)}}return Ao({type:i,selectors:[[`mat-menu`]],contentQueries:function(a,o,r){if(a&1&&Cm(r,Di,5)(r,Se,5)(r,Se,4),a&2){let s;JC(s=eb())&&(o.lazyContent=s.first),JC(s=eb())&&(o._allItems=s),JC(s=eb())&&(o.items=s)}},viewQuery:function(a,o){if(a&1&&bm(fr,5),a&2){let r;JC(r=eb())&&(o.templateRef=r.first)}},hostVars:3,hostBindings:function(a,o){a&2&&ko(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,rd],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,n=>n==null?null:rd(n)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[Lm([{provide:et,useExisting:i}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(a,o){a&1&&(Gl(),lm(0,t,3,12,`ng-template`))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--%NS%mat-menu-item-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-menu-item-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-menu-item-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-menu-item-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-menu-item-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--%NS%mat-menu-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-menu-container-color, var(--%NS%mat-sys-surface-container));
  box-shadow: var(--%NS%mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--%NS%mat-menu-divider-color, var(--%NS%mat-sys-surface-variant));
  margin-bottom: var(--%NS%mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--%NS%mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--%NS%mat-menu-item-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--%NS%mat-menu-item-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--%NS%mat-menu-item-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled], .mat-mdc-menu-item.mat-mdc-menu-item-disabled {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after, .mat-mdc-menu-item.mat-mdc-menu-item-disabled::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--%NS%mat-menu-item-spacing, 12px);
  height: var(--%NS%mat-menu-item-icon-size, 24px);
  width: var(--%NS%mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--%NS%mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--%NS%mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--%NS%mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--%NS%mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--%NS%mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--%NS%mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2})})()}return i})();var Mi=new y(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=g(ee);return()=>Cp(i)}});var ye=/* @__PURE__ */ new WeakMap;var Si=(()=>{class i{_canHaveBackdrop;_element=g(Xe);_viewContainerRef=g(Dr);_menuItemInstance=g(Se,{optional:!0,self:!0});_dir=g(S_,{optional:!0});_focusMonitor=g(ka);_ngZone=g(Q);_injector=g(ee);_scrollStrategy=g(Mi);_changeDetectorRef=g(Lo);_animationsDisabled=pn();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=$.EMPTY;_menuCloseSubscription=$.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=g(et,{optional:!0});this._parentMaterialMenu=t instanceof be?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&ye.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=ye.get(t);ye.set(t,this),n&&n!==this&&n._closeMenu();let a=this._createOverlay(t),o=a.getConfig(),r=o.positionStrategy;this._setPosition(t,r),this._canHaveBackdrop?o.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:o.hasBackdrop=t.hasBackdrop??!1,a.hasAttached()||(a.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof be&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(Gv(t.close)).subscribe(()=>{r.withLockedPosition(!1).reapplyLastPosition(),r.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof be&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(De(1)).subscribe(()=>{t.detach(),ye.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&ye.delete(n),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=Wo(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof be&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new wr({positionStrategy:Rp(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let a=n.connectionPair.overlayX===`start`?`after`:`before`,o=n.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(a,o)})})}_setPosition(e,t){let[n,a]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[o,r]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[s,c]=[o,r],[f,g]=[n,a],_=0;if(this._triggersSubmenu()){if(g=n=e.xPosition===`before`?`start`:`end`,a=f=n===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let b=this._parentMaterialMenu.items.first;this._parentInnerPadding=b?b._getHostElement().offsetTop:0}_=o===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(s=o===`top`?`bottom`:`top`,c=r===`top`?`bottom`:`top`);t.withPositions([{originX:n,originY:s,overlayX:f,overlayY:o,offsetY:_},{originX:a,originY:s,overlayX:g,overlayY:o,offsetY:_},{originX:n,originY:c,overlayX:f,overlayY:r,offsetY:-_},{originX:a,originY:c,overlayX:g,overlayY:r,offsetY:-_}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:fe(),a=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(wt(o=>this._menuOpen&&o!==this._menuItemInstance)):fe();return Lv(e,n,a,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new zn(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return ye.get(e)===this}_triggerIsAriaDisabled(){return rd(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){Ow()};static ɵdir=xo({type:i})}return i})();var qn=(()=>{class i extends Si{_cleanupTouchstart;_hoverSubscription=$.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new Oe;onMenuOpen=this.menuOpened;menuClosed=new Oe;onMenuClose=this.menuClosed;constructor(){super(!0);let e=g(Eo);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{wa(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){xa(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,n){t&1&&Im(`click`,function(o){return n._handleClick(o)})(`mousedown`,function(o){return n._handleMousedown(o)})(`keydown`,function(o){return n._handleKeydown(o)}),t&2&&ko(`aria-haspopup`,n.menu?`menu`:null)(`aria-expanded`,n.menuOpen)(`aria-controls`,n.menuOpen?n.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[am]})}return i})();var $n=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=we({type:i});static ɵinj=pe({imports:[Fg,Ko,Wy,gp]})}return i})();var j=new y(`CDK_TABLE`);var Qe=(()=>{class i{template=g(fr);static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`cdkCellDef`,``]]})}return i})();var We=(()=>{class i{template=g(fr);static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`cdkHeaderCellDef`,``]]})}return i})();var Zn=(()=>{class i{template=g(fr);static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`cdkFooterCellDef`,``]]})}return i})();var ie=(()=>{class i{_table=g(j,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,`-`),this._updateColumnCssClassName())}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`cdkColumnDef`,``]],contentQueries:function(t,n,a){if(t&1&&Cm(a,Qe,5)(a,We,5)(a,Zn,5),t&2){let o;JC(o=eb())&&(n.cell=o.first),JC(o=eb())&&(n.headerCell=o.first),JC(o=eb())&&(n.footerCell=o.first)}},inputs:{name:[0,`cdkColumnDef`,`name`],sticky:[2,`sticky`,`sticky`,rd],stickyEnd:[2,`stickyEnd`,`stickyEnd`,rd]}})}return i})();var Ue=class{constructor(l,e){e.nativeElement.classList.add(...l._columnCssClassName)}};var Jn=(()=>{class i extends Ue{constructor(){super(g(ie),g(Xe))}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[`cdk-header-cell`],[`th`,`cdk-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`cdk-header-cell`],features:[am]})}return i})();var ei=(()=>{class i extends Ue{constructor(){let e=g(ie),t=g(Xe);super(e,t);let n=e._table?._getCellRole();n&&t.nativeElement.setAttribute(`role`,n)}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[`cdk-cell`],[`td`,`cdk-cell`,``]],hostAttrs:[1,`cdk-cell`],features:[am]})}return i})();var nt=(()=>{class i{template=g(fr);_differs=g(Xm);columns;_columnsDiffer;ngOnChanges(e){if(!this._columnsDiffer){let t=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(t).create(),this._columnsDiffer.diff(t)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof xe?e.headerCell.template:this instanceof it?e.footerCell.template:e.cell.template}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,features:[Qu]})}return i})();var xe=(()=>{class i extends nt{_table=g(j,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[``,`cdkHeaderRowDef`,``]],inputs:{columns:[0,`cdkHeaderRowDef`,`columns`],sticky:[2,`cdkHeaderRowDefSticky`,`sticky`,rd]},features:[am,Qu]})}return i})();var it=(()=>{class i extends nt{_table=g(j,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[``,`cdkFooterRowDef`,``]],inputs:{columns:[0,`cdkFooterRowDef`,`columns`],sticky:[2,`cdkFooterRowDefSticky`,`sticky`,rd]},features:[am,Qu]})}return i})();var Ye=(()=>{class i extends nt{_table=g(j,{optional:!0});when;static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[``,`cdkRowDef`,``]],inputs:{columns:[0,`cdkRowDefColumns`,`columns`],when:[0,`cdkRowDefWhen`,`when`]},features:[am]})}return i})();var le=(()=>{class i{_viewContainer=g(Dr);cells;context;static mostRecentCellOutlet=null;constructor(){i.mostRecentCellOutlet=this}ngOnDestroy(){i.mostRecentCellOutlet===this&&(i.mostRecentCellOutlet=null)}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`cdkCellOutlet`,``]]})}return i})();var at=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵcmp=Ao({type:i,selectors:[[`cdk-header-row`],[`tr`,`cdk-header-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-header-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Dm(0,0)},dependencies:[le],encapsulation:2,changeDetection:1})}return i})();var ot=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵcmp=Ao({type:i,selectors:[[`cdk-row`],[`tr`,`cdk-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Dm(0,0)},dependencies:[le],encapsulation:2,changeDetection:1})}return i})();var ti=(()=>{class i{templateRef=g(fr);_contentClassNames=[`cdk-no-data-row`,`cdk-row`];_cellClassNames=[`cdk-cell`,`cdk-no-data-cell`];_cellSelector=`td, cdk-cell, [cdk-cell], .cdk-cell`;static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[`ng-template`,`cdkNoDataRow`,``]]})}return i})();var Xn=[`top`,`bottom`,`left`,`right`];var tt=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=/* @__PURE__ */ new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(l=>this._updateCachedSizes(l)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(l,e,t=!0,n=!0,a,o,r){this._isNativeHtmlTable=l,this._stickCellCss=e,this._isBrowser=t,this._needsPositionStickyOnElement=n,this.direction=a,this._positionListener=o,this._tableInjector=r,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(l,e){(e.includes(`left`)||e.includes(`right`))&&this._removeFromStickyColumnReplayQueue(l);let t=[];for(let n of l)n.nodeType===n.ELEMENT_NODE&&t.push(n,...Array.from(n.children));vI({write:()=>{for(let n of t)this._removeStickyStyle(n,e)}},{injector:this._tableInjector})}updateStickyColumns(l,e,t,n=!0,a=!0){if(!l.length||!this._isBrowser||!(e.some(V=>V)||t.some(V=>V))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let o=l[0],r=o.children.length,s=this.direction===`rtl`,c=s?`right`:`left`,f=s?`left`:`right`,g=e.lastIndexOf(!0),_=t.indexOf(!0),b,ht,ft;a&&this._updateStickyColumnReplayQueue({rows:[...l],stickyStartStates:[...e],stickyEndStates:[...t]}),vI({earlyRead:()=>{b=this._getCellWidths(o,n),ht=this._getStickyStartColumnPositions(b,e),ft=this._getStickyEndColumnPositions(b,t)},write:()=>{for(let V of l)for(let O=0;O<r;O++){let pt=V.children[O];e[O]&&this._addStickyStyle(pt,c,ht[O],O===g),t[O]&&this._addStickyStyle(pt,f,ft[O],O===_)}this._positionListener&&b.some(V=>!!V)&&(this._positionListener.stickyColumnsUpdated({sizes:g===-1?[]:b.slice(0,g+1).map((V,O)=>e[O]?V:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:_===-1?[]:b.slice(_).map((V,O)=>t[O+_]?V:null).reverse()}))}},{injector:this._tableInjector})}stickRows(l,e,t){if(!this._isBrowser)return;let n=t===`bottom`?l.slice().reverse():l,a=t===`bottom`?e.slice().reverse():e,o=[],r=[],s=[];vI({earlyRead:()=>{for(let c=0,f=0;c<n.length;c++){if(!a[c])continue;o[c]=f;let g=n[c];s[c]=this._isNativeHtmlTable?Array.from(g.children):[g];let _=this._retrieveElementSize(g).height;f+=_,r[c]=_}},write:()=>{let c=a.lastIndexOf(!0);for(let f=0;f<n.length;f++){if(!a[f])continue;let g=o[f],_=f===c;for(let b of s[f])this._addStickyStyle(b,t,g,_)}t===`top`?this._positionListener?.stickyHeaderRowsUpdated({sizes:r,offsets:o,elements:s}):this._positionListener?.stickyFooterRowsUpdated({sizes:r,offsets:o,elements:s})}},{injector:this._tableInjector})}updateStickyFooterContainer(l,e){this._isNativeHtmlTable&&vI({write:()=>{let t=l.querySelector(`tfoot`);t&&(e.some(n=>!n)?this._removeStickyStyle(t,[`bottom`]):this._addStickyStyle(t,`bottom`,0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(l,e){if(!l.classList.contains(this._stickCellCss))return;for(let n of e)l.style[n]=``,l.classList.remove(this._borderCellCss[n]);Xn.some(n=>e.indexOf(n)===-1&&l.style[n])?l.style.zIndex=this._getCalculatedZIndex(l):(l.style.zIndex=``,this._needsPositionStickyOnElement&&(l.style.position=``),l.classList.remove(this._stickCellCss))}_addStickyStyle(l,e,t,n){l.classList.add(this._stickCellCss),n&&l.classList.add(this._borderCellCss[e]),l.style[e]=`${t}px`,l.style.zIndex=this._getCalculatedZIndex(l),this._needsPositionStickyOnElement&&(l.style.cssText+=`position: -webkit-sticky; position: sticky; `)}_getCalculatedZIndex(l){let e={top:100,bottom:10,left:1,right:1},t=0;for(let n of Xn)l.style[n]&&(t+=e[n]);return t?`${t}`:``}_getCellWidths(l,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let t=[],n=l.children;for(let a=0;a<n.length;a++){let o=n[a];t.push(this._retrieveElementSize(o).width)}return this._cachedCellWidths=t,t}_getStickyStartColumnPositions(l,e){let t=[],n=0;for(let a=0;a<l.length;a++)e[a]&&(t[a]=n,n+=l[a]);return t}_getStickyEndColumnPositions(l,e){let t=[],n=0;for(let a=l.length;a>0;a--)e[a]&&(t[a]=n,n+=l[a]);return t}_retrieveElementSize(l){let e=this._elemSizeCache.get(l);if(e)return e;let t=l.getBoundingClientRect(),n={width:t.width,height:t.height};return this._resizeObserver&&(this._elemSizeCache.set(l,n),this._resizeObserver.observe(l,{box:`border-box`})),n}_updateStickyColumnReplayQueue(l){this._removeFromStickyColumnReplayQueue(l.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(l)}_removeFromStickyColumnReplayQueue(l){let e=new Set(l);for(let t of this._updatedStickyColumnsParamsToReplay)t.rows=t.rows.filter(n=>!e.has(n));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(t=>!!t.rows.length)}_updateCachedSizes(l){let e=!1;for(let t of l){let n=t.borderBoxSize?.length?{width:t.borderBoxSize[0].inlineSize,height:t.borderBoxSize[0].blockSize}:{width:t.contentRect.width,height:t.contentRect.height};n.width!==this._elemSizeCache.get(t.target)?.width&&Ti(t.target)&&(e=!0),this._elemSizeCache.set(t.target,n)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let t of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(t.rows,t.stickyStartStates,t.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function Ti(i){return[`cdk-cell`,`cdk-header-cell`,`cdk-footer-cell`].some(l=>i.classList.contains(l))}function Kn(i){return Error(`Could not find column with id "${i}".`)}var ke=new y(`STICKY_POSITIONING_LISTENER`);var rt=(()=>{class i{viewContainer=g(Dr);elementRef=g(Xe);constructor(){let e=g(j);e._rowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`rowOutlet`,``]]})}return i})();var st=(()=>{class i{viewContainer=g(Dr);elementRef=g(Xe);constructor(){let e=g(j);e._headerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`headerRowOutlet`,``]]})}return i})();var lt=(()=>{class i{viewContainer=g(Dr);elementRef=g(Xe);constructor(){let e=g(j);e._footerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`footerRowOutlet`,``]]})}return i})();var dt=(()=>{class i{viewContainer=g(Dr);elementRef=g(Xe);constructor(){let e=g(j);e._noDataRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||i)};static ɵdir=xo({type:i,selectors:[[``,`noDataRowOutlet`,``]]})}return i})();var ct=(()=>{class i{_differs=g(Xm);_changeDetectorRef=g(Lo);_elementRef=g(Xe);_dir=g(S_,{optional:!0});_platform=g(jt);_viewRepeater;_viewportRuler=g(Ki);_injector=g(ee);_virtualScrollViewport=g(a7,{optional:!0,host:!0});_positionListener=g(ke,{optional:!0})||g(ke,{optional:!0,skipSelf:!0});_document=g(P);_data;_renderedRange;_onDestroy=new W;_renderRows;_renderChangeSubscription=null;_columnDefsByName=/* @__PURE__ */ new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=/* @__PURE__ */ new Set;_customRowDefs=/* @__PURE__ */ new Set;_customHeaderRowDefs=/* @__PURE__ */ new Set;_customFooterRowDefs=/* @__PURE__ */ new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=/* @__PURE__ */ new Map;_rowDefsByView=/* @__PURE__ */ new WeakMap;_isNativeHtmlTable;_stickyStyler;stickyCssClass=`cdk-table-sticky`;needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new W;_footerRowStickyUpdates=new W;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute(`role`);return e===`grid`||e===`treegrid`?`gridcell`:`cell`}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new W;_dataStream=new W;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new Oe;viewChange=new Or({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;get renderedRows(){return this._renderRows}constructor(){g(new ea(`role`),{optional:!0})||this._elementRef.nativeElement.setAttribute(`role`,`table`),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName===`TABLE`,this._dataDiffer=this._differs.find([]).create((t,n)=>this.trackBy?this.trackBy(n.dataIndex,n.data):n)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(Gv(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new $x:new bt,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),PX(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let t=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,t,(n,a,o)=>this._getEmbeddedViewArgs(n.item,o),n=>n.item.data,n=>{if(n.operation===ys.INSERTED&&n.context){this._renderCellTemplateForItem(n.record.item.rowDef,n.context);let a=t.get(n.record.currentIndex);this._rowDefsByView.set(a,n.record.item.rowDef)}}),e.forEachIdentityChange(n=>{let a=n.currentIndex,o=t.get(a);if(this._rowDefsByView.get(o)!==n.item.rowDef){t.remove(a);let r=this._renderRow(this._rowOutlet,n.item.rowDef,a,{$implicit:n.item.data});this._rowDefsByView.set(r,n.item.rowDef)}else o.context.$implicit=n.item.data}),this._updateRowIndexContext(),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let n=Gn(this._headerRowOutlet,`thead`);n&&(n.style.display=e.length?``:`none`)}let t=this._headerRowDefs.map(n=>n.sticky);this._stickyStyler.clearStickyPositioning(e,[`top`]),this._stickyStyler.stickRows(e,t,`top`),this._headerRowDefs.forEach(n=>n.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let n=Gn(this._footerRowOutlet,`tfoot`);n&&(n.style.display=e.length?``:`none`)}let t=this._footerRowDefs.map(n=>n.sticky);this._stickyStyler.clearStickyPositioning(e,[`bottom`]),this._stickyStyler.stickRows(e,t,`bottom`),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,t),this._footerRowDefs.forEach(n=>n.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),t=this._getRenderedRows(this._rowOutlet),n=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...t,...n],[`left`,`right`]),this._stickyColumnStylesNeedReset=!1),e.forEach((a,o)=>{this._addStickyColumnStyles([a],this._headerRowDefs[o])}),this._rowDefs.forEach(a=>{let o=[];for(let r=0;r<t.length;r++)this._renderRows[r].rowDef===a&&o.push(t[r]);this._addStickyColumnStyles(o,a)}),n.forEach((a,o)=>{this._addStickyColumnStyles([a],this._footerRowDefs[o])}),Array.from(this._columnDefsByName.values()).forEach(a=>a.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let t=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||t,this._forceRecalculateCellWidths=t,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],t=Math.min(this._data.length,this._renderedRange.end),n=this._cachedRenderRowsMap;this._cachedRenderRowsMap=/* @__PURE__ */ new Map;for(let a=this._renderedRange.start;a<t;a++){let o=this._data[a],r=this._getRenderRowsForData(o,a,n.get(o));this._cachedRenderRowsMap.has(o)||this._cachedRenderRowsMap.set(o,/* @__PURE__ */ new WeakMap);for(let s=0;s<r.length;s++){let c=r[s],f=this._cachedRenderRowsMap.get(c.data);f.has(c.rowDef)?f.get(c.rowDef).push(c):f.set(c.rowDef,[c]),e.push(c)}}return e}_getRenderRowsForData(e,t,n){return this._getRowDefs(e,t).map(o=>{let r=n&&n.has(o)?n.get(o):[];if(r.length){let s=r.shift();return s.dataIndex=t,s}else return{data:e,rowDef:o,dataIndex:t}})}_cacheColumnDefs(){this._columnDefsByName.clear(),je(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(t=>{this._columnDefsByName.has(t.name),this._columnDefsByName.set(t.name,t)})}_cacheRowDefs(){this._headerRowDefs=je(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=je(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=je(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(t=>!t.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(o,r)=>{let s=!!r.getColumnsDiff();return o||s},t=this._rowDefs.reduce(e,!1);t&&this._forceRenderDataRows();let n=this._headerRowDefs.reduce(e,!1);n&&this._forceRenderHeaderRows();let a=this._footerRowDefs.reduce(e,!1);return a&&this._forceRenderFooterRows(),t||n||a}_switchDataSource(e){this._data=[],PX(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;PX(this.dataSource)?e=this.dataSource.connect(this):Tt(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=fe(this.dataSource)),this._renderChangeSubscription=_v([e,this.viewChange]).pipe(Gv(this._onDestroy)).subscribe(([t,n])=>{this._data=t||[],this._renderedRange=n,this._dataStream.next(t),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,t)=>this._renderRow(this._headerRowOutlet,e,t)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,t)=>this._renderRow(this._footerRowOutlet,e,t)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,t){let n=Array.from(t?.columns||[]).map(r=>{let s=this._columnDefsByName.get(r);if(!s)throw Kn(r);return s}),a=n.map(r=>r.sticky),o=n.map(r=>r.stickyEnd);this._stickyStyler.updateStickyColumns(e,a,o,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let t=[];for(let n=0;n<e.viewContainer.length;n++){let a=e.viewContainer.get(n);t.push(a.rootNodes[0])}return t}_getRowDefs(e,t){if(this._rowDefs.length===1)return[this._rowDefs[0]];let n=[];if(this.multiTemplateDataRows)n=this._rowDefs.filter(a=>!a.when||a.when(t,e));else{let a=this._rowDefs.find(o=>o.when&&o.when(t,e))||this._defaultRowDef;a&&n.push(a)}return n.length,n}_getEmbeddedViewArgs(e,t){let n=e.rowDef,a={$implicit:e.data};return{templateRef:n.template,context:a,index:t}}_renderRow(e,t,n,a={}){let o=e.viewContainer.createEmbeddedView(t.template,a,n);return this._renderCellTemplateForItem(t,a),o}_renderCellTemplateForItem(e,t){for(let n of this._getCellTemplates(e))le.mostRecentCellOutlet&&le.mostRecentCellOutlet._viewContainer.createEmbeddedView(n,t);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let t=0,n=e.length;t<n;t++){let o=e.get(t).context;o.count=n,o.first=t===0,o.last=t===n-1,o.even=t%2===0,o.odd=!o.even,this.multiTemplateDataRows?(o.dataIndex=this._renderRows[t].dataIndex,o.renderIndex=t):o.index=this._renderRows[t].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,t=>{let n=this._columnDefsByName.get(t);if(!n)throw Kn(t);return e.extractCellTemplate(n)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(t,n)=>t||n.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:`ltr`,t=this._injector;this._stickyStyler=new tt(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,t),(this._dir?this._dir.change:fe()).pipe(Gv(this._onDestroy)).subscribe(n=>{this._stickyStyler.direction=n,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let t=typeof requestAnimationFrame<`u`?kv:Ov;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(Pv(0,t),Gv(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(n,a)=>this._measureRangeSize(n,a)}),_v([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(Gv(this._onDestroy)).subscribe(([n,a])=>{if(!(!a.sizes||!a.offsets||!a.elements))for(let o=0;o<a.elements.length;o++){let r=a.elements[o];if(r){let s=a.offsets[o],c=n!==0?Math.max(n-s,s):-s;for(let f of r)f.style.top=`${-c}px`}}}),_v([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(Gv(this._onDestroy)).subscribe(([n,a])=>{if(!(!a.sizes||!a.offsets||!a.elements))for(let o=0;o<a.elements.length;o++){let r=a.elements[o];if(r)for(let s of r)s.style.bottom=`${n+a.offsets[o]}px`}})}_getOwnDefs(e){return e.filter(t=>!t._table||t._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let t=this._rowOutlet.viewContainer.length===0;if(t===this._isShowingNoDataRow)return;let n=this._noDataRowOutlet.viewContainer;if(t){let a=n.createEmbeddedView(e.templateRef),o=a.rootNodes[0];if(a.rootNodes.length===1&&o?.nodeType===this._document.ELEMENT_NODE){o.setAttribute(`role`,`row`),o.classList.add(...e._contentClassNames);let r=o.querySelectorAll(e._cellSelector);for(let s=0;s<r.length;s++)r[s].classList.add(...e._cellClassNames)}}else n.clear();this._isShowingNoDataRow=t,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,t){if(e.start>=e.end||t!==`vertical`)return 0;let n=this.viewChange.value,a=this._rowOutlet.viewContainer;e.start<n.start||(e.end,n.end);let o=e.start-n.start,r=e.end-e.start,s,c;for(let _=0;_<r;_++){let b=a.get(_+o);if(b&&b.rootNodes.length){s=c=b.rootNodes[0];break}}for(let _=r-1;_>-1;_--){let b=a.get(_+o);if(b&&b.rootNodes.length){c=b.rootNodes[b.rootNodes.length-1];break}}let f=s?.getBoundingClientRect?.(),g=c?.getBoundingClientRect?.();return f&&g?g.bottom-f.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function n(r,s){r&1&&Wl(0,2)}function a(r,s){r&1&&(Ls(0,`thead`,0),Dm(1,1),Bl(),Ls(2,`tbody`,0),Dm(3,2)(4,3),Bl(),Ls(5,`tfoot`,0),Dm(6,4),Bl())}function o(r,s){r&1&&Dm(0,1)(1,2)(2,3)(3,4)}return Ao({type:i,selectors:[[`cdk-table`],[`table`,`cdk-table`,``]],contentQueries:function(s,c,f){if(s&1&&Cm(f,ti,5)(f,ie,5)(f,Ye,5)(f,xe,5)(f,it,5),s&2){let g;JC(g=eb())&&(c._noDataRow=g.first),JC(g=eb())&&(c._contentColumnDefs=g),JC(g=eb())&&(c._contentRowDefs=g),JC(g=eb())&&(c._contentHeaderRowDefs=g),JC(g=eb())&&(c._contentFooterRowDefs=g)}},hostAttrs:[1,`cdk-table`],hostVars:2,hostBindings:function(s,c){s&2&&Qs(`cdk-table-fixed-layout`,c.fixedLayout)},inputs:{trackBy:`trackBy`,dataSource:`dataSource`,multiTemplateDataRows:[2,`multiTemplateDataRows`,`multiTemplateDataRows`,rd],fixedLayout:[2,`fixedLayout`,`fixedLayout`,rd],recycleRows:[2,`recycleRows`,`recycleRows`,rd]},outputs:{contentChanged:`contentChanged`},exportAs:[`cdkTable`],features:[Lm([{provide:j,useExisting:i},{provide:ke,useValue:null}])],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(s,c){s&1&&(Gl(e),Wl(0),Wl(1,1),PC(2,n,1,0),PC(3,a,7,0)(4,o,4,0)),s&2&&(jI(2),VC(c._isServer?2:-1),jI(),VC(c._isNativeHtmlTable?3:4))},dependencies:[st,rt,dt,lt],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2,changeDetection:1})})()}return i})();function je(i,l){return i.concat(Array.from(l))}function Gn(i,l){let e=l.toUpperCase(),t=i.viewContainer.element.nativeElement;for(;t;){let n=t.nodeType===1?t.nodeName:null;if(n===e)return t;if(n===`TABLE`)break;t=t.parentNode}return null}var ni=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=we({type:i});static ɵinj=pe({imports:[vp]})}return i})();var ii=new y(`MAT_SORT_DEFAULT_OPTIONS`);var mt=(()=>{class i{_defaultOptions;_initializedStream=new kr(1);sortables=/* @__PURE__ */ new Map;_stateChanges=new W;active;start=`asc`;get direction(){return this._direction}set direction(e){this._direction=e}_direction=``;disableClear;disabled=!1;sortChange=new Oe;initialized=this._initializedStream;constructor(e){this._defaultOptions=e}register(e){this.sortables.set(e.id,e)}deregister(e){this.sortables.delete(e.id)}sort(e){this.active!=e.id?(this.active=e.id,this.direction=e.start?e.start:this.start):this.direction=this.getNextSortDirection(e),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(e){if(!e)return``;let t=e?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,n=Ii(e.start||this.start,t),a=n.indexOf(this.direction)+1;return a>=n.length&&(a=0),n[a]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static ɵfac=function(t){return new(t||i)(Ht(ii,8))};static ɵdir=xo({type:i,selectors:[[``,`matSort`,``]],hostAttrs:[1,`mat-sort`],inputs:{active:[0,`matSortActive`,`active`],start:[0,`matSortStart`,`start`],direction:[0,`matSortDirection`,`direction`],disableClear:[2,`matSortDisableClear`,`disableClear`,rd],disabled:[2,`matSortDisabled`,`disabled`,rd]},outputs:{sortChange:`matSortChange`},exportAs:[`matSort`],features:[Qu]})}return i})();function Ii(i,l){let e=[`asc`,`desc`];return i==`desc`&&e.reverse(),l||e.push(``),e}var ai=(()=>{class i{_sort=g(mt,{optional:!0});_columnDef=g(ie,{optional:!0});_changeDetectorRef=g(Lo);_focusMonitor=g(ka);_elementRef=g(Xe);_ariaDescriber=g(SA,{optional:!0});_renderChanges;_animationsDisabled=pn();_recentlyCleared=rr(null);_sortButton;id;arrowPosition=`after`;start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(e){this._updateSortActionDescription(e)}_sortActionDescription=`Sort`;disableClear;constructor(){g(E_).load(Tg);let e=g(ii,{optional:!0});this._sort,e?.arrowPosition&&(this.arrowPosition=e?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=Lv(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(`.mat-sort-header-container`),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let e=this._isSorted(),t=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(e&&!this._isSorted()?t:null)}}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(e.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction===`asc`||this._sort.direction===`desc`)}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction==`asc`?`ascending`:`descending`:`none`}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(e){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,e)),this._sortActionDescription=e}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`*`,[[``,`matSortHeaderIcon`,``]]],t=[`*`,`[matSortHeaderIcon]`];function n(o,r){o&1&&(lp(),Hl(0,`svg`,3),ym(1,`path`,4),Ul())}function a(o,r){o&1&&(Hl(0,`div`,2),Wl(1,1,null,n,2,0),Ul())}return Ao({type:i,selectors:[[``,`mat-sort-header`,``]],hostAttrs:[1,`mat-sort-header`],hostVars:3,hostBindings:function(r,s){r&1&&Im(`click`,function(){return s._toggleOnInteraction()})(`keydown`,function(f){return s._handleKeydown(f)})(`mouseleave`,function(){return s._recentlyCleared.set(null)}),r&2&&(ko(`aria-sort`,s._getAriaSortAttribute()),Qs(`mat-sort-header-disabled`,s._isDisabled()))},inputs:{id:[0,`mat-sort-header`,`id`],arrowPosition:`arrowPosition`,start:`start`,disabled:[2,`disabled`,`disabled`,rd],sortActionDescription:`sortActionDescription`,disableClear:[2,`disableClear`,`disableClear`,rd]},exportAs:[`matSortHeader`],ngContentSelectors:t,decls:4,vars:17,consts:[[1,`mat-sort-header-container`,`mat-focus-indicator`],[1,`mat-sort-header-content`],[1,`mat-sort-header-arrow`],[`viewBox`,`0 -960 960 960`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z`]],template:function(r,s){r&1&&(Gl(e),Hl(0,`div`,0)(1,`div`,1),Wl(2),Ul(),PC(3,a,3,0,`div`,2),Ul()),r&2&&(Qs(`mat-sort-header-sorted`,s._isSorted())(`mat-sort-header-position-before`,s.arrowPosition===`before`)(`mat-sort-header-descending`,s._sort.direction===`desc`)(`mat-sort-header-ascending`,s._sort.direction===`asc`)(`mat-sort-header-recently-cleared-ascending`,s._recentlyCleared()===`asc`)(`mat-sort-header-recently-cleared-descending`,s._recentlyCleared()===`desc`)(`mat-sort-header-animations-disabled`,s._animationsDisabled),ko(`tabindex`,s._isDisabled()?null:0)(`role`,s._isDisabled()?null:`button`),jI(3),VC(s._renderArrow()?3:-1))},styles:[`.mat-sort-header {
  cursor: pointer;
}

.mat-sort-header-disabled {
  cursor: default;
}

.mat-sort-header-container {
  display: flex;
  align-items: center;
  letter-spacing: normal;
  outline: 0;
}
[mat-sort-header].cdk-keyboard-focused .mat-sort-header-container, [mat-sort-header].cdk-program-focused .mat-sort-header-container {
  border-bottom: var(--%NS%mat-focus-indicator-fallback-border-style, solid) 1px currentColor;
}
.mat-sort-header-container::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 4px) * -1);
}

.mat-sort-header-content {
  display: flex;
  align-items: center;
}

.mat-sort-header-position-before {
  flex-direction: row-reverse;
}

@keyframes _mat-sort-header-recently-cleared-ascending {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-25%);
    opacity: 0;
  }
}
@keyframes _mat-sort-header-recently-cleared-descending {
  from {
    transform: translateY(0) rotate(180deg);
    opacity: 1;
  }
  to {
    transform: translateY(25%) rotate(180deg);
    opacity: 0;
  }
}
.mat-sort-header-arrow {
  height: 12px;
  width: 12px;
  position: relative;
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1), opacity 225ms cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  overflow: visible;
  color: var(--%NS%mat-sort-arrow-color, var(--%NS%mat-sys-on-surface));
}
.mat-sort-header.cdk-keyboard-focused .mat-sort-header-arrow, .mat-sort-header.cdk-program-focused .mat-sort-header-arrow, .mat-sort-header:hover .mat-sort-header-arrow {
  opacity: 0.54;
}
.mat-sort-header .mat-sort-header-sorted .mat-sort-header-arrow {
  opacity: 1;
}
.mat-sort-header-descending .mat-sort-header-arrow {
  transform: rotate(180deg);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transform: translateY(-25%);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-ascending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-recently-cleared-descending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-descending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-animations-disabled .mat-sort-header-arrow {
  transition-duration: 0ms;
  animation-duration: 0ms;
}
.mat-sort-header-arrow > svg, .mat-sort-header-arrow [matSortHeaderIcon] {
  width: 24px;
  height: 24px;
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -12px 0 0 -12px;
  transform: translateZ(0);
}
.mat-sort-header-arrow, [dir=rtl] .mat-sort-header-position-before .mat-sort-header-arrow {
  margin: 0 0 0 6px;
}
.mat-sort-header-position-before .mat-sort-header-arrow, [dir=rtl] .mat-sort-header-arrow {
  margin: 0 6px 0 0;
}
`],encapsulation:2})})()}return i})();var oi=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=we({type:i});static ɵinj=pe({imports:[Wy]})}return i})();var ri=(()=>{class i extends ct{stickyCssClass=`mat-mdc-table-sticky`;needsPositionStickyOnElement=!1;static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function n(r,s){r&1&&Wl(0,2)}function a(r,s){r&1&&(Ls(0,`thead`,0),Dm(1,1),Bl(),Ls(2,`tbody`,2),Dm(3,3)(4,4),Bl(),Ls(5,`tfoot`,0),Dm(6,5),Bl())}function o(r,s){r&1&&Dm(0,1)(1,3)(2,4)(3,5)}return Ao({type:i,selectors:[[`mat-table`],[`table`,`mat-table`,``]],hostAttrs:[1,`mat-mdc-table`,`mdc-data-table__table`],hostVars:2,hostBindings:function(s,c){s&2&&Qs(`mat-table-fixed-layout`,c.fixedLayout)},exportAs:[`matTable`],features:[Lm([{provide:ct,useExisting:i},{provide:j,useExisting:i},{provide:ke,useValue:null}]),am],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`role`,`rowgroup`,1,`mdc-data-table__content`],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(s,c){s&1&&(Gl(e),Wl(0),Wl(1,1),PC(2,n,1,0),PC(3,a,7,0)(4,o,4,0)),s&2&&(jI(2),VC(c._isServer?2:-1),jI(),VC(c._isNativeHtmlTable?3:4))},dependencies:[st,rt,dt,lt],styles:[`.mat-mdc-table-sticky {
  position: sticky !important;
}

mat-table {
  display: block;
}

mat-header-row {
  min-height: var(--%NS%mat-table-header-container-height, 56px);
}

mat-row {
  min-height: var(--%NS%mat-table-row-item-container-height, 52px);
}

mat-footer-row {
  min-height: var(--%NS%mat-table-footer-container-height, 52px);
}

mat-row, mat-header-row, mat-footer-row {
  display: flex;
  border-width: 0;
  border-bottom-width: 1px;
  border-style: solid;
  align-items: center;
  box-sizing: border-box;
}

mat-cell:first-of-type, mat-header-cell:first-of-type, mat-footer-cell:first-of-type {
  padding-left: 24px;
}
[dir=rtl] mat-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:first-of-type:not(:only-of-type) {
  padding-left: 0;
  padding-right: 24px;
}
mat-cell:last-of-type, mat-header-cell:last-of-type, mat-footer-cell:last-of-type {
  padding-right: 24px;
}
[dir=rtl] mat-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:last-of-type:not(:only-of-type) {
  padding-right: 0;
  padding-left: 24px;
}

mat-cell, mat-header-cell, mat-footer-cell {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  word-wrap: break-word;
  min-height: inherit;
}

.mat-mdc-table {
  min-width: 100%;
  border: 0;
  border-spacing: 0;
  table-layout: auto;
  white-space: normal;
  background-color: var(--%NS%mat-table-background-color, var(--%NS%mat-sys-surface));
}

.mat-table-fixed-layout {
  table-layout: fixed;
}

.mdc-data-table__cell {
  box-sizing: border-box;
  overflow: hidden;
  text-align: start;
  text-overflow: ellipsis;
}

.mdc-data-table__cell,
.mdc-data-table__header-cell {
  padding: 0 16px;
}

.mat-mdc-header-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-header-container-height, 56px);
  color: var(--%NS%mat-table-header-headline-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-header-headline-font, var(--%NS%mat-sys-title-small-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-header-headline-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-size: var(--%NS%mat-table-header-headline-size, var(--%NS%mat-sys-title-small-size, 14px));
  font-weight: var(--%NS%mat-table-header-headline-weight, var(--%NS%mat-sys-title-small-weight, 500));
}

.mat-mdc-row {
  height: var(--%NS%mat-table-row-item-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
}

.mat-mdc-row,
.mdc-data-table__content {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-table-row-item-label-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-row-item-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-row-item-label-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-row-item-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}

.mat-mdc-footer-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-footer-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-footer-supporting-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-footer-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-footer-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-footer-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-table-footer-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

.mat-mdc-header-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-header-headline-tracking, var(--%NS%mat-sys-title-small-tracking));
  font-weight: inherit;
  line-height: inherit;
  box-sizing: border-box;
  text-overflow: ellipsis;
  overflow: hidden;
  outline: none;
  text-align: start;
}
.mdc-data-table__row:last-child > .mat-mdc-header-cell {
  border-bottom: none;
}

.mat-mdc-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  line-height: inherit;
}
.mdc-data-table__row:last-child > .mat-mdc-cell {
  border-bottom: none;
}

.mat-mdc-footer-cell {
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

mat-row.mat-mdc-row,
mat-header-row.mat-mdc-header-row,
mat-footer-row.mat-mdc-footer-row {
  border-bottom: none;
}

.mat-mdc-table tbody,
.mat-mdc-table tfoot,
.mat-mdc-table thead,
.mat-mdc-cell,
.mat-mdc-footer-cell,
.mat-mdc-header-row,
.mat-mdc-row,
.mat-mdc-footer-row,
.mat-mdc-table .mat-mdc-header-cell {
  background: inherit;
}

.mat-mdc-table mat-header-row.mat-mdc-header-row,
.mat-mdc-table mat-row.mat-mdc-row,
.mat-mdc-table mat-footer-row.mat-mdc-footer-cell {
  height: unset;
}

mat-header-cell.mat-mdc-header-cell,
mat-cell.mat-mdc-cell,
mat-footer-cell.mat-mdc-footer-cell {
  align-self: stretch;
}
`],encapsulation:2,changeDetection:1})})()}return i})();var si=(()=>{class i extends Qe{static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[``,`matCellDef`,``]],features:[Lm([{provide:Qe,useExisting:i}]),am]})}return i})();var li=(()=>{class i extends We{static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[``,`matHeaderCellDef`,``]],features:[Lm([{provide:We,useExisting:i}]),am]})}return i})();var di=(()=>{class i extends ie{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[``,`matColumnDef`,``]],inputs:{name:[0,`matColumnDef`,`name`]},features:[Lm([{provide:ie,useExisting:i}]),am]})}return i})();var ci=(()=>{class i extends Jn{static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[`mat-header-cell`],[`th`,`mat-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`mat-mdc-header-cell`,`mdc-data-table__header-cell`],features:[am]})}return i})();var mi=(()=>{class i extends ei{static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[`mat-cell`],[`td`,`mat-cell`,``]],hostAttrs:[1,`mat-mdc-cell`,`mdc-data-table__cell`],features:[am]})}return i})();var ui=(()=>{class i extends xe{static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[``,`matHeaderRowDef`,``]],inputs:{columns:[0,`matHeaderRowDef`,`columns`],sticky:[2,`matHeaderRowDefSticky`,`sticky`,rd]},features:[Lm([{provide:xe,useExisting:i}]),am]})}return i})();var hi=(()=>{class i extends Ye{static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵdir=xo({type:i,selectors:[[``,`matRowDef`,``]],inputs:{columns:[0,`matRowDefColumns`,`columns`],when:[0,`matRowDefWhen`,`when`]},features:[Lm([{provide:Ye,useExisting:i}]),am]})}return i})();var fi=(()=>{class i extends at{static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵcmp=Ao({type:i,selectors:[[`mat-header-row`],[`tr`,`mat-header-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-header-row`,`mdc-data-table__header-row`],exportAs:[`matHeaderRow`],features:[Lm([{provide:at,useExisting:i}]),am],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Dm(0,0)},dependencies:[le],encapsulation:2,changeDetection:1})}return i})();var pi=(()=>{class i extends ot{static ɵfac=(()=>{let e;return function(n){return(e||(e=mr(i)))(n||i)}})();static ɵcmp=Ao({type:i,selectors:[[`mat-row`],[`tr`,`mat-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-row`,`mdc-data-table__row`],exportAs:[`matRow`],features:[Lm([{provide:ot,useExisting:i}]),am],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,n){t&1&&Dm(0,0)},dependencies:[le],encapsulation:2,changeDetection:1})}return i})();var gi=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=we({type:i});static ɵinj=pe({imports:[ni,Wy]})}return i})();var _i=()=>i=>i.pipe(z(l=>{let e=l.get(`pageIndex`),t=l.get(`pageSize`);return{pageIndex:e?+e:1,pageSize:t?+t:5}}));var yi=()=>i=>i.pipe(z(l=>l.get(`query`)||``));var bi=()=>i=>i.pipe(z(l=>({sortBy:l.get(`sortBy`)||`id`,sortDirection:l.get(`sortDirection`)||`asc`})));var ut=i=>[i];var Ni=(i,l)=>[i,l];function Fi(i,l){if(i&1){let e=ZC();Ls(0,`button`,21),Ob(1,`translate`),Ob(2,`translate`),Im(`click`,function(){Qf(e);let n=KC();return Xf(n.onQueryRemove())}),Ls(3,`mat-icon`),bb(4,`close`),Bl()()}i&2&&(gm(`matTooltip`,Fb(1,2,`uni.clear`)),ko(`aria-label`,Fb(2,4,`uni.clear`)))}function Ai(i,l){i&1&&(Ls(0,`th`,22),bb(1),Ob(2,`translate`),Bl()),i&2&&(jI(),Om(Fb(2,1,`table.posts.id.title`)))}function Pi(i,l){if(i&1&&(Ls(0,`td`,23),bb(1),Bl()),i&2){let e=l.$implicit;jI(),Zl(` `,e.id,` `)}}function Bi(i,l){i&1&&(Ls(0,`th`,22),bb(1),Ob(2,`translate`),Bl()),i&2&&(jI(),Om(Fb(2,1,`table.posts.title.title`)))}function Hi(i,l){if(i&1&&(Ls(0,`td`,23),bb(1),Bl()),i&2){let e=l.$implicit;jI(),Zl(` `,e.title,` `)}}function Li(i,l){i&1&&(Ls(0,`th`,24),bb(1,`\xA0`),Bl())}function zi(i,l){if(i&1){let e=ZC();Ls(0,`td`,23)(1,`button`,25),Ob(2,`translate`),Ls(3,`mat-icon`),bb(4,`more_vert`),Bl()(),Ls(5,`mat-menu`,null,0)(7,`a`,26),Ob(8,`localize`),Ls(9,`mat-icon`),bb(10,`info`),Bl(),Ls(11,`span`),bb(12),Ob(13,`translate`),Bl()(),Ls(14,`a`,26),Ob(15,`localize`),Ls(16,`mat-icon`),bb(17,`edit`),Bl(),Ls(18,`span`),bb(19),Ob(20,`translate`),Bl()(),Ls(21,`button`,27),Im(`deleted`,function(){let n=Qf(e).$implicit,a=KC();return Xf(a.onDeleted(n.id))}),Ls(22,`mat-icon`),bb(23,`delete`),Bl(),Ls(24,`span`),bb(25),Ob(26,`translate`),Bl()()()()}if(i&2){let e=l.$implicit,t=nb(6),n=KC();jI(),gm(`matMenuTriggerFor`,t),ko(`aria-label`,Fb(2,8,`uni.aria-label.show-actions`)),jI(6),gm(`routerLink`,Rb(20,Ni,Fb(8,10,`/`),e.id)),jI(5),Om(Fb(13,12,`uni.detail`)),jI(2),gm(`routerLink`,xb(23,ut,Fb(15,14,`/`+e.id+`/`+n.ROUTE_DEFINITION.POSTS.EDIT))),jI(5),Om(Fb(20,16,`uni.edit`)),jI(2),gm(`appPostDelete`,e.id),jI(4),Om(Fb(26,18,`uni.delete`))}}function Vi(i,l){i&1&&mm(0,`tr`,28)}function ji(i,l){i&1&&mm(0,`tr`,29)}function Ui(i,l){i&1&&(Ls(0,`div`,30)(1,`a`,31),Ob(2,`localize`),bb(3),Ob(4,`translate`),Bl()()),i&2&&(jI(),gm(`routerLink`,xb(6,ut,Fb(2,2,`/`))),jI(2),Om(Fb(4,4,`breadcrumbs.app.posts`)))}var or=(()=>{class i{constructor(){this.apiService=g(rt$1),this.rxdbProvider=g(IX),this.router=g(Pe),this.route=g(gn),this.breadcrumbsPortalService=g(iN),this.ROUTE_DEFINITION=hZ,this.displayedColumns=[`id`,`title`,`actions`],this.pageSizeOptions=[5,10,25,100],this.destroyRef=g(ue),this.data=rr([]),this.totalCount=rr(0),this.query=rr(``),this.pageSize=rr(5),this.pageIndex=rr(1),this.sortBy=rr(`id`),this.sortDirection=rr(`asc`),this.dbReady=rr(!1),Ip(()=>{this.dbReady()&&this.apiService.listAndCount({page:this.pageIndex(),limit:this.pageSize(),sort:this.sortBy(),order:this.sortDirection(),query:this.query()}).pipe(w(this.destroyRef)).subscribe(e=>{this.data.set(e.items),this.totalCount.set(e.totalCount)})})}ngOnDestroy(){this.portalContent?.detach()}ngOnInit(){this.breadcrumbsPortalService.setPortal(this.portalContent),_v([this.route.queryParamMap.pipe(_i()),this.route.queryParamMap.pipe(yi()),this.route.queryParamMap.pipe(bi())]).pipe(Qd(1e3),w(this.destroyRef)).subscribe(([e,t,n])=>{this.query.set(t),this.pageIndex.set(e.pageIndex||1),this.pageSize.set(e.pageSize||5),this.sortBy.set(n.sortBy||`id`),this.sortDirection.set(n.sortDirection||`asc`)}),this.rxdbProvider.dataBaseReady$.pipe(wt(e=>!!e),sf()).subscribe(()=>this.dbReady.set(!0))}onPageChange(e){let t=null;e.pageSize===this.pageSize()&&(t=e.pageIndex+1>1?e.pageIndex+1:null),this.setFiltersToRoute({pageIndex:t,pageSize:e.pageSize})}trackByPostId(e,t){return t.id}onDeleted(e){this.data.update(t=>t.filter(n=>n.id!==e))}onSortChange(e){this.setFiltersToRoute({sortBy:e.active,sortDirection:e.direction,pageIndex:null})}onQueryChange(e){let t=e.target.value;this.setFiltersToRoute({query:t?encodeURIComponent(t):null,pageIndex:null})}onQueryRemove(){this.setFiltersToRoute({query:null,pageIndex:null})}onClear(){this.setFiltersToRoute({query:null,pageIndex:null,pageSize:null,sortBy:null,sortDirection:null})}setFiltersToRoute(e){this.router.navigate([],{queryParams:e,queryParamsHandling:`merge`,replaceUrl:!0})}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=Ao({type:i,selectors:[[`app-post-list`]],viewQuery:function(t,n){if(t&1&&bm(zO,7),t&2){let a;JC(a=eb())&&(n.portalContent=a.first)}},hostAttrs:[1,`block`,`container`,`py-4`,`space-y-2`],decls:34,vars:33,consts:[[`menu`,`matMenu`],[1,`w-full`],[`matInput`,``,3,`input`,`ngModelChange`,`placeholder`,`ngModel`],[`matSuffix`,``,`mat-icon-button`,``,3,`matTooltip`],[1,`flex`,`items-end`,`justify-end`,`gap-2`],[`mat-button`,``,3,`click`],[`mat-button`,``,3,`routerLink`],[`mat-table`,``,`matSort`,``,`matSortDisableClear`,``,3,`matSortChange`,`fixedLayout`,`dataSource`,`matSortActive`,`matSortDirection`,`trackBy`],[`width`,`200`],[`width`,`auto`],[`width`,`50`],[`matColumnDef`,`id`],[`mat-header-cell`,``,`mat-sort-header`,``,`disableClear`,``,4,`matHeaderCellDef`],[`mat-cell`,``,4,`matCellDef`],[`matColumnDef`,`title`],[`matColumnDef`,`actions`],[`mat-header-cell`,``,4,`matHeaderCellDef`],[`mat-header-row`,``,4,`matHeaderRowDef`],[`mat-row`,``,4,`matRowDef`,`matRowDefColumns`],[3,`page`,`pageSizeOptions`,`pageSize`,`pageIndex`,`length`],[`class`,`container py-4`,4,`cdkPortal`],[`matSuffix`,``,`mat-icon-button`,``,3,`click`,`matTooltip`],[`mat-header-cell`,``,`mat-sort-header`,``,`disableClear`,``],[`mat-cell`,``],[`mat-header-cell`,``],[`mat-icon-button`,``,3,`matMenuTriggerFor`],[`mat-menu-item`,``,3,`routerLink`],[`mat-menu-item`,``,3,`deleted`,`appPostDelete`],[`mat-header-row`,``],[`mat-row`,``],[1,`container`,`py-4`],[`mat-button`,``,`color`,`primary`,3,`routerLink`]],template:function(t,n){t&1&&(Ls(0,`mat-form-field`,1)(1,`mat-label`),bb(2),Ob(3,`translate`),Bl(),Ls(4,`input`,2),Ob(5,`translate`),Tw(),Im(`input`,function(o){return n.onQueryChange(o)})(`ngModelChange`,function(o){return n.query.set(o)}),Bl(),PC(6,Fi,5,6,`button`,3),Bl(),Ls(7,`div`,4)(8,`button`,5),Im(`click`,function(){return n.onClear()}),bb(9),Ob(10,`translate`),Bl(),Ls(11,`a`,6),Ob(12,`localize`),bb(13),Ob(14,`translate`),Bl()(),Ls(15,`table`,7),Im(`matSortChange`,function(o){return n.onSortChange(o)}),Ls(16,`colgroup`),mm(17,`col`,8)(18,`col`,9)(19,`col`,10),Bl(),$l(20,11),um(21,Ai,3,3,`th`,12)(22,Pi,2,1,`td`,13),zl(),$l(23,14),um(24,Bi,3,3,`th`,12)(25,Hi,2,1,`td`,13),zl(),$l(26,15),um(27,Li,2,0,`th`,16)(28,zi,27,25,`td`,13),zl(),um(29,Vi,1,0,`tr`,17)(30,ji,1,0,`tr`,18),Bl(),Ls(31,`mat-paginator`,19),Ob(32,`translate`),Im(`page`,function(o){return n.onPageChange(o)}),Bl(),um(33,Ui,5,8,`div`,20)),t&2&&(jI(2),Om(Fb(3,19,`input.search.label`)),jI(2),gm(`placeholder`,Fb(5,21,`input.search.placeholder`))(`ngModel`,n.query()),Sw(),jI(2),VC(n.query()?6:-1),jI(3),Om(Fb(10,23,`uni.clear-filters`)),jI(2),gm(`routerLink`,xb(31,ut,Fb(12,25,`/`+n.ROUTE_DEFINITION.POSTS.CREATE))),jI(2),Om(Fb(14,27,`uni.create`)),jI(2),gm(`fixedLayout`,!0)(`dataSource`,n.data())(`matSortActive`,n.sortBy())(`matSortDirection`,n.sortDirection())(`trackBy`,n.trackByPostId),jI(14),gm(`matHeaderRowDef`,n.displayedColumns),jI(),gm(`matRowDefColumns`,n.displayedColumns),jI(),gm(`pageSizeOptions`,n.pageSizeOptions)(`pageSize`,n.pageSize())(`pageIndex`,n.pageIndex()-1)(`length`,n.totalCount()),ko(`aria-label`,Fb(32,29,`uni.aria-label.select-page-of-posts`)))},dependencies:[$b,bC,gi,ri,li,ui,di,si,hi,ci,mi,fi,pi,ca,Rt,oi,mt,ai,$n,be,Se,qn,x$,A$,jg,$g,hS,za,br,ha,ti$1,Ft,rr$1,qe,Oe$1,Ur$1,bn,jr,Zi,U$,fr$1,zO,w$1,eN,H$],encapsulation:2})}}return i})();export{or as PostListComponent};