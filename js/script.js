window.onload = function () {
  let likeButtons = [
    document.getElementById("like1"),
    document.getElementById("like2"),
    document.getElementById("like3"),
    document.getElementById("like4"),
    document.getElementById("like5"),
    document.getElementById("like6"),
    document.getElementById("like7"),
    document.getElementById("like8"),
    document.getElementById("like9"),
    document.getElementById("like10"),
  ];

  likeButtons.forEach(function (likeButton) {
    likeButton.addEventListener("click", function () {
      let currentSrc = likeButton.getAttribute("src");
      likeButton.setAttribute(
        "src",
        currentSrc === "./icons/like.svg"
          ? "./icons/likeFill.svg"
          : "./icons/like.svg"
      );
    });
  });

  let players = [];
  for (let i = 1; i <= 10; i++) {
    players.push(document.getElementById("player" + i));
  }

  let timerID;

  function resetTimer() {
    clearInterval(timerID);
    musicTextLength1.innerText = "00:00";
  }

  function togglePlay(player, playButton) {
    players.forEach((p, index) => {
      if (p !== player) {
        p.pause();
        const otherPlayButton = document.querySelector(
          `img[data-player-id="player${index + 1}"]`
        );
        if (otherPlayButton) {
          otherPlayButton.setAttribute("src", "./icons/play.svg");
        }
      }
    });

    if (player.paused) {
      player.play();
      playButton.setAttribute("src", "./icons/pause.svg");
    } else {
      player.pause();
      playButton.setAttribute("src", "./icons/play.svg");
    }
  }

  let playerImage = document.getElementById("playerImage");
  let nameEdit = document.getElementById("nameEdit");
  let nameEdit2 = document.getElementById("nameEdit2");
  let musPlayer = document.getElementById("musPlayer");
  let musicTextLength1 = document.getElementById("musicTextLength1");
  let musicTextLength2 = document.getElementById("musicTextLength2");
  let musicTextLength3 = document.getElementById("musicTextLength3");

  function play(rangeValue) {
    musPlayer.innerHTML = "";
    let range = document.createElement("input");
    range.type = "range";
    range.style.cursor = "pointer";
    range.min = "0";
    range.max = `${rangeValue.duration}`;
    range.value = rangeValue.currentTime;
    range.style.accentColor = "#1ed760";
    range.style.width = "400px";
    range.style.marginLeft = "20px";
    musPlayer.appendChild(range);

    musPlayerVolume.innerHTML = "";
    let range2 = document.createElement("input");
    range2.type = "range";
    range2.style.cursor = "pointer";
    range2.min = "0";
    range2.max = "1";
    range2.step = "0.1";
    range2.value = "1";
    range2.style.accentColor = "#1ed760";
    range2.style.width = "100px";
    range2.style.marginLeft = "20px";
    musPlayerVolume.appendChild(range2);

    resetTimer();

    timerID = setInterval(function () {
      range.value = rangeValue.currentTime;
      musicTextLength1.innerText = splitTime(rangeValue.currentTime);
    }, 1000);

    range.addEventListener("input", function () {
      rangeValue.currentTime = range.value;
    });

    range2.addEventListener("input", function () {
      rangeValue.volume = range2.value;
      if (range2.value == 0) {
        volumeImage.src = "./icons/volume_off.svg";
      } else {
        volumeImage.src = "./icons/volume_up.svg";
      }
    });

    musicTextLength1.innerText = splitTime(rangeValue.currentTime);
    musicTextLength1.classList.add("musicLengthContent");
    musicTextLength2.innerText = "/";
    musicTextLength2.style.marginLeft = "5px";
    musicTextLength2.classList.add("musicLengthContent");
    musicTextLength3.innerText = `${splitTime(rangeValue.duration)}`;
    musicTextLength3.style.marginLeft = "5px";
    musicTextLength3.classList.add("musicLengthContent");

    let volumeContainer = document.getElementById("volumeContainer");
    volumeContainer.innerHTML = "";
    let volumeImage = document.createElement("img");
    volumeImage.src = "./icons/volume_up.svg";
    volumeImage.style.marginLeft = "10px";
    volumeImage.style.cursor = "pointer";
    volumeImage.style.width = "30px";
    volumeContainer.appendChild(volumeImage);
  }

  function splitTime(sec) {
    return (
      getCorrectFormat(Math.floor(sec / 60)) +
      ":" +
      getCorrectFormat(Math.floor(sec % 60))
    );
  }

  function getCorrectFormat(time) {
    return time < 10 ? "0" + time : time;
  }

  for (let i = 1; i <= 10; i++) {
    document
      .getElementById("play" + i)
      .setAttribute("data-player-id", "player" + i);
  }

  const songInfo = [
    {
      title: "Троянди",
      artist: "100лиця",
      image: "./image/f1.jpg",
      player: players[0],
    },
    {
      title: "Як ти там",
      artist: "ALEKSEEV",
      image: "./image/f2.jpg",
      player: players[1],
    },
    {
      title: "Файна",
      artist: "KALUSH, Skofka",
      image: "./image/f3.jpg",
      player: players[2],
    },
    {
      title: "Свята",
      artist: "KAZKA",
      image: "./image/f4.jpg",
      player: players[3],
    },
    {
      title: "Хочу повірити",
      artist: "Kristonko",
      image: "./image/f5.jpg",
      player: players[4],
    },
    {
      title: "Сексуальна",
      artist: "Mirami",
      image: "./image/f6.jpg",
      player: players[5],
    },
    {
      title: "Провела Екскурсію",
      artist: "Parfeniuk",
      image: "./image/f7.jpg",
      player: players[6],
    },
    {
      title: "OK",
      artist: "Tricky Nicki, Freaky Siren",
      image: "./image/f8.jpg",
      player: players[7],
    },
    {
      title: "Дежавю UA VERSION",
      artist: "Артем Пивоваров",
      image: "./image/f9.jpg",
      player: players[8],
    },
    {
      title: "Долоньки",
      artist: "Ірина Федишин",
      image: "./image/f10.jpg",
      player: players[9],
    },
  ];

  let player = document.getElementById("player");
  let playerImages = document.getElementById("playerImage");

  songInfo.forEach((info, index) => {
    document
      .getElementById("play" + (index + 1))
      .addEventListener("click", function () {
        if (info.player.paused) {
          play(info.player);
        }
        player.classList.add("player");
        playerImages.classList.add("playerImage");
        togglePlay(info.player, this);
        nameEdit.innerText = info.artist;
        nameEdit2.innerText = info.title;
        playerImage.style.backgroundImage = `url(${info.image})`;
      });
  });
};
