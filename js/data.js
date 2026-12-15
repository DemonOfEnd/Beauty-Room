/* All content can be edited here; no customer data is stored. */
(function(root){
const photos={
 interior:7750099, room:6899549, nails:6135695, natural:6135685, nails2:6135675, nails3:5484948, brows:6135621, brows2:6953617, lashes:7446922, lashes2:5128233, facial:7446677, facial2:5069433, facial3:7446667, anna:8834025, maria:33867535, kate:33867544
};
const categories=[{id:'nails',title:'Маникюр',image:'nails',desc:'Аккуратность в каждой детали.',from:1200},{id:'brows',title:'Брови',image:'brows',desc:'Форма, оттенок и укладка.',from:700},{id:'lashes',title:'Ресницы',image:'lashes',desc:'Уход с выбранным эффектом.',from:500},{id:'face',title:'Уход за лицом',image:'facial',desc:'Время для себя и отдыха.',from:1900}];
const make=(id,cat,title,price,time,image,desc,tags,extra={})=>({id,cat,title,price,time,image,desc,tags,...extra});
const services=[
make('n-natural','nails','Маникюр без покрытия',1200,45,'natural','Обработка ногтей и кутикулы, придание формы без цветного покрытия.',['natural','simple']),
make('n-color','nails','Маникюр с покрытием',1800,75,'nails','Маникюр и покрытие выбранного оттенка. Возможность обсудить декор с мастером.',['color','design','notice']),
make('n-renew','nails','Снятие и новое покрытие',2000,90,'nails2','Снятие предыдущего покрытия, маникюр и новый цвет.',['color','design','complex']),
make('n-strength','nails','Укрепление ногтей',500,20,'natural','Дополнительная услуга к маникюру. Самостоятельно не бронируется.',['strength'],{addon:true}),
make('n-set','nails','Маникюр с покрытием и укреплением',2300,95,'nails3','Маникюр с покрытием (1 800 ₽) и укреплением (500 ₽).',['strength','complex','color'],{bundle:true}),
make('b-shape','brows','Коррекция бровей',700,25,'brows','Оформление формы с учётом ваших пожеланий.',['shape','natural','simple']),
make('b-color','brows','Окрашивание бровей',800,30,'brows2','Подбор оттенка и окрашивание.',['color','notice']),
make('b-set','brows','Коррекция и окрашивание',1200,45,'brows2','Форма и оттенок за одно посещение.',['shape','color','complex','notice']),
make('b-style','brows','Долговременная укладка',1700,60,'brows','Укладка волосков для выбранного направления.',['style','expressive']),
make('l-lift','lashes','Ламинирование ресниц',1800,60,'lashes','Процедура для создания аккуратного изгиба ресниц.',['natural','notice','lift']),
make('l-color','lashes','Окрашивание ресниц',500,25,'lashes2','Окрашивание ресниц в выбранный оттенок.',['color','simple','natural']),
make('l-set','lashes','Комплекс ламинирования и окрашивания',2100,75,'lashes','Ламинирование и окрашивание за одно посещение.',['complex','expressive','lift']),
make('f-hydrate','face','Увлажняющий уход',2000,50,'facial','Косметический уход с увлажняющими средствами.',['hydrate','natural']),
make('f-clean','face','Очищающий уход',2200,60,'facial2','Косметическая процедура мягкого очищения.',['clean','complex']),
make('f-relax','face','Расслабляющий уход',1900,45,'facial3','Спокойный уходовый ритуал для отдыха.',['relax','simple','natural'])];
const opt=(id,label)=>({id,label});
const questions=[{title:'Какую услугу вы рассматриваете?',options:[opt('nails','Маникюр'),opt('brows','Уход за бровями'),opt('lashes','Уход за ресницами'),opt('face','Уход за лицом'),opt('any','Пока не определилась')]},{title:'Какой результат вы хотите получить?',byCategory:{nails:[opt('natural','Аккуратные натуральные ногти'),opt('color','Красивое цветное покрытие'),opt('strength','Укрепление ногтей'),opt('design','Дизайн и декор')],brows:[opt('shape','Аккуратная форма'),opt('color','Более выразительный цвет'),opt('style','Укладка и фиксация'),opt('complex','Комплексный уход')],lashes:[opt('expressive','Более выразительный взгляд'),opt('natural','Естественный эффект'),opt('color','Подчёркнутые и ухоженные ресницы')],face:[opt('hydrate','Увлажнение'),opt('clean','Очищение'),opt('relax','Расслабляющий уход')],any:[opt('nails','Уход за ногтями'),opt('brows','Оформление бровей'),opt('lashes','Уход за ресницами'),opt('face','Уход за лицом'),opt('any','Хочу просто выбрать что-то для себя')]}},{title:'Какой результат вам ближе?',options:[opt('natural','Максимально естественный'),opt('notice','Заметный, но аккуратный'),opt('expressive','Выразительный'),opt('any','Пока не знаю')]},{title:'Как часто вы готовы посещать салон?',options:[opt('regular','Регулярно'),opt('monthly','Раз в месяц'),opt('needed','Только по необходимости'),opt('any','Пока не определилась')]},{title:'Что для вас важнее при выборе процедуры?',options:[opt('price','Стоимость'),opt('time','Продолжительность'),opt('natural','Естественный результат'),opt('complex','Комплексный уход')]},{title:'Когда хотели бы записаться?',options:[opt('soon','В ближайшие дни'),opt('week','На следующей неделе'),opt('month','В течение месяца'),opt('browse','Пока просто изучаю услуги')]}];
const rules={nails:{natural:'n-natural',color:'n-color',strength:'n-set',design:'n-color'},brows:{shape:'b-shape',color:'b-color',style:'b-style',complex:'b-set'},lashes:{expressive:'l-set',natural:'l-lift',color:'l-color'},face:{hydrate:'f-hydrate',clean:'f-clean',relax:'f-relax'}};
const masters=[{name:'Анна',role:'Мастер ногтевого сервиса',years:6,image:'anna',desc:'Помогает выбрать форму, оттенок и формат маникюра.'},{name:'Мария',role:'Мастер по оформлению бровей и ресниц',years:4,image:'maria',desc:'Внимательно обсуждает пожелания к форме и эффекту.'},{name:'Екатерина',role:'Специалист по уходовым процедурам',years:5,image:'kate',desc:'Создаёт спокойную атмосферу и подбирает формат косметического ухода.'}];
const gallery=[['nails','nails','Цветное покрытие'],['brows','brows','Оформление бровей'],['lashes','lashes','Уход за ресницами'],['facial','face','Уходовый ритуал'],['nails2','nails','Маникюр в салоне'],['brows2','brows','Работа с оттенком'],['lashes2','lashes','Процедура для ресниц'],['facial3','face','Расслабляющий уход']];
const data={photos,categories,services,questions,rules,masters,gallery,localPhotos:false};
if(typeof module!=='undefined')module.exports=data;else root.BeautyData=data;
})(typeof globalThis!=='undefined'?globalThis:this);
