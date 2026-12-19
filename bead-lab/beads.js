let catalog=[];function item(id,cn,en,mat,shape,color,size=45,extra={}){catalog.push({id,cn,en,mat,shape,color,size,...extra});return id}
const pal=['#f8b5d9','#a9bfff','#c2b2fa','#a7e6dc','#eef0fa','#ef8aae','#83c7fa','#f8d87f','#ffffff','#9186cf','#cecee1','#a7a4ad'];
const colorNames=[['樱花粉','Rose'],['冰川蓝','Ice'],['浅薰衣草','Lilac'],['薄荷','Mint'],['月光白','Moon'],['莓果粉','Berry'],['湖水蓝','Lagoon'],['柠檬糖','Lemon']];
['#f2a2ce','#91cbf7','#b69ff8','#9ee2d4','#e6e8f9','#ef82a9','#66b9ef','#f8d78a'].forEach((c,i)=>item('g'+i,colorNames[i][0]+'玻璃',colorNames[i][1]+' glass','glass','round',c,46));
['#c8b6f7','#92d4f7','#e6a4d0','#c3ecd7'].forEach((c,i)=>item('j'+i,['幻紫切面','冰蓝切面','莓粉切面','薄荷切面'][i],['Amethyst facet','Ice facet','Berry facet','Mint facet'][i],'glass','gem',c,48));
['#fff4f5','#e4e8ff','#f5cce5','#e1f0ff','#fae2c5'].forEach((c,i)=>item('p'+i,['月光珍珠','极光珍珠','粉色珍珠','冰晶珍珠','蜜桃珍珠'][i],['Moon pearl','Aurora pearl','Pink pearl','Ice pearl','Peach pearl'][i],'pearl','round',c,i%2?48:43));
['#f1a9cb','#98bdff','#bc9aea','#99d9d0','#eaf1fa','#f8d4a5','#db5e96','#798bc7'].forEach((c,i)=>item('m'+i,colorNames[i][0]+'磨砂',colorNames[i][1]+' matte','matte','round',c,46));
['#cc70c8','#8bb9f7','#b99be9','#67d3bb','#e4b1e6','#f0c777'].forEach((c,i)=>item('c'+i,['紫莓猫眼','冰蓝猫眼','雾紫猫眼','青绿猫眼','粉雾猫眼','蜜金猫眼'][i],['Berry cat eye','Ice cat eye','Lilac cat eye','Mint cat eye','Blush cat eye','Honey cat eye'][i],'cat','round',c,47));
item('s0','银色隔珠','Silver spacer','metal','spacer','#ced2e4',22);item('s1','金属圆珠','Silver sphere','metal','round','#bbc4df',36);item('s2','铬银星星','Chrome star','metal','star','#cdd3e7',58);item('s3','银色爱心','Chrome heart','metal','heart','#c9cfe1',55);item('s4','银色月牙','Chrome moon','metal','moon','#cbd3f1',53);item('s5','金属蝴蝶结','Chrome bow','metal','bow','#ccd1eb',60);
item('h0','樱桃爱心','Cherry heart','charm','heart','#e75591',59,{surface:'glass'});item('h1','蜜桃爱心','Peach heart','charm','heart','#f5a7c8',56,{surface:'matte'});item('h2','冰蓝爱心','Ice heart','charm','heart','#96c9ff',58,{surface:'glass'});item('h3','幻紫星星','Lilac star','charm','star','#bf9cf4',56,{surface:'pearl'});item('h4','柠檬星星','Lemon star','charm','star','#f6d779',54,{surface:'glass'});item('h5','糖果蝴蝶结','Candy bow','charm','bow','#f7a5cb',65,{surface:'glass'});item('h6','紫色蝴蝶结','Violet bow','charm','bow','#b5a2fb',65,{surface:'pearl'});item('h7','透明小花','Ice flower','charm','flower','#a4c9f8',59,{surface:'glass'});item('h8','粉色小花','Pink flower','charm','flower','#ef96bb',59,{surface:'matte'});item('h9','薄荷蝴蝶','Mint butterfly','charm','butterfly','#94dfcf',65,{surface:'glass'});item('h10','极光月亮','Aurora moon','charm','moon','#c7bafa',55,{surface:'pearl'});item('h11','透明方糖','Glass cube','charm','cube','#d4c2fd',51,{surface:'glass'});item('h12','磨砂方糖','Frost cube','charm','cube','#acdafa',49,{surface:'matte'});item('h13','玫瑰蝴蝶','Rose butterfly','charm','butterfly','#f0aad4',65,{surface:'pearl'});
'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(k=>item('l'+k,k+' 字母珠',k+' letter','letter','letter','#fff9fc',43,{letter:k,surface:'matte'}));
item('k0','极光闪粉','Aurora glitter','glitter','round','#bca5f9',48);item('k1','月光闪粉','Moon glitter','glitter','round','#d8ebfa',47);item('k2','蜜粉闪耀','Blush glitter','glitter','round','#f2a4d4',48);item('k3','镭射星星','Holo star','glitter','star','#a9c7fa',58);item('k4','亮片爱心','Glitter heart','glitter','heart','#f29ec9',58);item('k5','银河蝴蝶','Galaxy butterfly','glitter','butterfly','#b7a0eb',65);
const presets=[{name:'Sweet Orbit',cn:'甜心轨道',ids:['p0','g0','h3','p1','s0','c2','k3','h0','g0','s0','p0','c0','h5','c0','p0','s0','g0','h2','k3','c2','s0','p1','h3','g0']},{name:'Cyber Ice',cn:'冰晶未来',ids:['g1','j1','s1','g6','p3','s0','s2','j0','g1','c1','s0','g4','s3','g4','s0','c1','g1','j0','s2','s0','p3','g6','s1','j1']},{name:'Candy Crush',cn:'糖果派对',ids:['m0','m1','h4','m2','g3','p0','h8','m0','m7','h5','g2','m1','h9','m1','g2','h5','m7','m0','h8','p0','g3','m2','h4','m1']},{name:'Silver Angel',cn:'银色天使',ids:['s0','p0','s1','p1','s2','p3','j1','s0','s4','p0','s5','p0','s3','p0','s5','p0','s4','s0','j1','p3','s2','p1','s1','p0']}];
const line=(prefix,material,shape,entries,size=46)=>entries.forEach(([cn,en,col,pattern,size0],i)=>item(prefix+i,cn,en,material,shape,'#'+col,size0||size,{pattern}))
line('n','stone','round',[
['蓝月光','Blue moonstone','b6ceee','luna'],['粉晶','Rose quartz','f3adbf','quartz'],['青金石','Lapis lazuli','253e97','lapis'],['绿松石','Turquoise','59c6c0','turq'],['黑曜石','Obsidian','222332','black'],['紫水晶','Amethyst','9964cb','quartz'],['海蓝宝','Aquamarine','7ccedc','quartz'],['苔藓玛瑙','Moss agate','6e9678','moss'],['蜜蜡','Amber','de8120','amber'],['白水晶','Rock crystal','dce2eb','clear'],['茶晶','Smoky quartz','967971','clear'],['赤玉髓','Carnelian','ac3622','amber'],['白松石','Howlite','efeced','turq'],['深海月光','Labradorite','435179','luna'],['樱花玛瑙','Sakura agate','f8b8b3','moss']])
line('a','art','round',[
['蓝白雏菊','Porcelain daisy','184fc7','daisy'],['草莓奶糖','Pink candy','f592b0','stripe'],['柠檬笑脸','Lemon smile','ffd429','smile'],['森林格纹','Evergreen check','008b68','check'],['海盐螺旋','Sea swirl','224fb9','swirl'],['奶油斑点','Cow print','fff8ee','cow'],['樱桃波点','Cherry dots','da2842','dot'],['油画小花','Meadow bloom','ff827d','daisy'],['柑橘漩涡','Citrus twist','ff972d','swirl'],['黑白棋盘','Chessboard','1f2030','check'],['紫罗兰笑脸','Lilac smile','c5a7ff','smile'],['薄荷波点','Mint dots','4dbfa8','dot'],['圣诞拐杖','Candy cane','d43139','stripe'],['蓝莓条纹','Blueberry','2b4dc5','stripe']])
line('w','wood','round',[['白橡木','Oak','cf9b64','wood'],['红檀木','Sandalwood','8d3e27','wood'],['胡桃木','Walnut','68402d','wood'],['黑檀木','Ebony','362d32','wood']])
line('f','glass','gem',[['石榴红','Garnet','c6274a'],['祖母绿','Emerald','149178'],['天青石','Sapphire','365cdc'],['黄水晶','Citrine','ffc343'],['白钻','Diamond','f1f5fe']])
line('b','pearl','baroque',[['巴洛克珍珠','Baroque pearl','fff6ea'],['孔雀黑珍珠','Peacock pearl','525064'],['霞光珍珠','Sunrise pearl','f6d4c1']])
line('d','metal','spacer',[['金色隔片','Gold spacer','ffc85c',null,21],['玫瑰金隔片','Rose spacer','ec987a',null,21]])
item('gold','镀金圆珠','Gold bead','metal','round','#fcd16e',31)
item('sun','金色星星','Gold star','metal','star','#f9c963',53)
item('rose','金属玫瑰心','Rose gold heart','metal','heart','#f5aa8c',52)
item('daisy','白色雏菊','White daisy','charm','flower','#fffafa',47,{surface:'ceramic'})
item('scarlet','树莓红心','Raspberry heart','charm','heart','#e02343',50,{surface:'ceramic'})
item('ocean','深蓝蝴蝶','Ocean butterfly','charm','butterfly','#295ae6',56,{surface:'glass'})
item('pop','海盐星星','Blue star','charm','star','#1756c4',52,{surface:'ceramic'})
item('ribbon','红丝带','Red bow','charm','bow','#da1930',58,{surface:'ceramic'})
item('onyx','黑曜心','Onyx heart','charm','heart','#24202c',46,{surface:'ceramic'})
;['0','1','2','3','4','5','6','7','8','9'].forEach(letter=>item('num'+letter,letter+' 数字珠',letter+' number','letter','letter','#fffaf5',42,{letter,surface:'ceramic'}))
const byId=Object.fromEntries(catalog.map(i=>[i.id,i]))
for(let [i,n] of ['蜜杏','蔷薇','雾蓝'].entries()){let b=byId['m'+(5+i)];b.cn=n+'磨砂';b.en=['Peach','Rose','Dusk'][i]+' matte'}
const styles=[
['珠光海岸','Pearl coast','p0 n9 s0 n0 n6 b0 n0 n9 s1 n6 p0 b0 n0 s0 p0 n6 s1 n9 n0 b0 p0 n6 s0 n0 p0 n9'],
['晴天假期','Sunny days','g1 p0 a0 p0 gold n6 p0 a1 p0 d0 a0 p0 p0 scarlet p0 p0 a0 d0 p0 a1 p0 n6 gold p0 a0 p0 g1'],
['山野来信','Into the woods','w2 w0 n7 gold w0 n12 w0 n7 n7 w2 w0 d0 n3 d0 w0 w2 n7 n7 w0 n12 w0 gold n7 w0 w2'],
['樱桃汽水','Cherry soda','a6 s1 p0 a9 p0 scarlet a2 p0 m6 s1 p0 a6 ribbon a6 p0 s1 m6 p0 a2 scarlet p0 a9 p0 s1 a6'],
['银河漫游','Night sky','n4 s1 s0 n13 n2 s1 n9 n13 p1 n4 s0 n2 s4 n2 s0 n4 p1 n13 n9 s1 n2 n13 s0 s1 n4'],
['紫晶花园','Lilac garden','p0 g4 n5 p1 k0 j0 s0 n1 p2 g2 j2 n5 h9 n5 j2 g2 p2 n1 s0 j0 k0 p1 n5 g4 p0']
].map(([cn,name,ids])=>({cn,name,ids:ids.split(' ')})).concat(presets)
const picks='a0 n0 scarlet p0 n3 s2 a2 g0 b0 a4 d0 daisy n1 n2 h9 a1 w0 m2 n9 a9 sun s5 f1 c0 n6 a6 h0 d1 k0 a3 n5 s4 j0 a7 oCean n4'.toLowerCase().split(' ')
const categories=['picks','stone','art','glass','pearl','matte','glitter','cat','metal','wood','charm','letter','all']
const pendants=['scarlet','sun','h9','s5','h4','s4','daisy','ocean','k4','g2','p0','h2','s3']
for(const id of pendants){
 const a=byId[id],ch={...a,id:'drop'+id,cn:a.cn+'吊坠',en:a.en+' pendant',mat:'drop',surface:a.surface||a.mat,drop:true,size:56}
 byId[ch.id]=ch;catalog.push(ch)
}
categories.splice(3,0,'drop')
styles[1].ids[13]='dropscarlet';styles[4].ids[12]='drops4'
picks.splice(2,1,'dropscarlet');picks.splice(15,1,'drops5')
