import React from 'react';
import Image1 from './assets/images/din_1.png';
import Image2 from './assets/images/logo_copy_1.svg';
import Image3 from './assets/images/image_3.png';
import Image4 from './assets/images/image_4.png';

function App() {
	return <>
  <nav>
    <img src={Image2} alt="" width="118px" height="119px"></img>
    <div class="cont1">
      <p>О нас</p>
      <p>Услуги</p>
      <p>Аренда</p>
    </div>
    <button><i>Связаться</i></button>
  </nav>
  <main>
    <section class="space1">
      <div class="cont3">
      <div class="cont2">
      <h1 class="size1"><i>Веломастерская “Велозар”</i></h1>
      <p class="size-p">
        Мы, мастера веломастерской «Велозар», как раз те самые счастливые люди, которые смогли превратить свое увлечение и хобби в профессию. Мы сами любим кататься и хотим чтобы Ваш двухколесный друг приносил Вам только радость и удовольствие от езды.
      </p>
      </div>
      <img src={Image1} alt="" width="543px" height="533px"></img>
      </div>
    </section>
    <section class="space2">
      <div class="cont3">
      <div class="cont2">
      <h2 class="size2"><i>Что мы предлагаем</i></h2>
      <p class="size-p">
        <i>В нашей мастерской можно выполнить комплексное техническое обслуживание велосипеда, ремонт и настройку всех его узлов, шиномонтажные работы. Вовремя проведенное ТО велосипеда помогает избежать многих проблем и дорогого ремонта.  Все работы выполняем качественно и с душой.</i>
      </p>
      </div>
      <img class="img3" src={Image3} alt="" width="520px" height="604px"></img>
      </div>
    </section>
    <section class="space3">
      <p class="size2-p"><i>
        Приехав к нам однажды, многие наши клиенты становятся постоянными, а часть из них даже друзьями.<br/>
        <br/>А также в нашей мастерской можно отремонтировать электросамокат и электровелосипед.
      </i></p>
    </section>
    <section class="space4">
      <div class="cont4">
        <div class="sq color1">
          <div class="line"></div>
          <p class="size3-p">
            <i>Годовое ТО</i>
          </p>
        </div>
        <div class="sq color2">
          <div class="line"></div>
          <p class="size3-p">
            <i>Выравнивание колес</i>
          </p>
        </div>
        <div class="sq color3">
          <div class="line"></div>
          <p class="size3-p">
            <i>Настройка переключателей</i>
          </p>
        </div>
      </div>
    </section>
    <section class="space5">
      <div class="cont3">
      <img src={Image4} alt="" width="637px" height="800px"></img>
      <div class="cont2">
      <h2 class="size3"><i>Прокат велосипедов</i></h2>
      <p class="size3 wight_p">
        <i>У нас вы можете взять на прокат хорошо обслуженные и настроенные велосипеды. Как раз мы находимся в прекрасном парке!</i>
      </p>
      </div>
      </div>
    </section>
  </main>
	</>;
}

export default App;
