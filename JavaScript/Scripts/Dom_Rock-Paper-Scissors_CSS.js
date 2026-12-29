let score = localStorage.getItem('score') ? JSON.parse(localStorage.getItem('score')) : {
        wins: 0,
        ties: 0,
        losses: 0
      };

      localStorage.setItem('score',JSON.stringify(score))

      console.log(score);

      function compPlay() {
        const compchoice =  Math.random()
        let compMove = '';
        if (compchoice > 0 && compchoice <= 1/3) {
          compMove = 'rock';
        } else if (compchoice > 1/3 && compchoice <= 2/3) {
          compMove = 'paper';
        } else {
          compMove = 'scissors';
        }
        return compMove;
      }

      function playRound(playermove, compMove) {
        let result = '';
        if (playerMove === compMove) {
          console.log("It's a tie!");
          result = 'tie';
        } else if (
          (playerMove === 'rock' && compMove === 'scissors') ||
          (playerMove === 'paper' && compMove === 'rock') ||
          (playerMove === 'scissors' && compMove === 'paper')
        ) {
          result = 'win';
          console.log("You win!");
        } else {
          result = 'lose';
          console.log("You lose!");
        }

        if (result === 'win') {
          score.wins ++;
        } else if (result === 'tie') {
          score.ties ++;
        } else {
          score.losses ++;
        }

        document.querySelector('.js-moves').innerHTML = `You: <img src="images/${playerMove}-emoji.png"  class="played_move_icon" alt="">
      <img src="images/${compMove}-emoji.png" class="played_move_icon" alt=""> :Computer`;
        
        document.querySelector('.js-result').innerHTML = `YOU ${result.toUpperCase()}!`;

        localStorage.setItem('score',JSON.stringify(score));
        console.log(score);
      }
      function updateScoreElement() {
        document.querySelector('.js-score')
      .innerHTML = `Wins: ${score.wins}, Ties: ${score.ties}, Losses: ${score.losses}`;
      }