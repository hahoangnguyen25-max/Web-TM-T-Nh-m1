$(function () {
    // Khai bao cac doi tuong giao dien theo cach su dung jQuery trong bai hoc
    var container = $('#container');
    var bird = $('#bird');
    var pole1 = $('#pole_1');
    var pole2 = $('#pole_2');
    var scoreBox = $('#score');
    var levelBox = $('#level');
    var playButton = $('#play_btn');
    var restartButton = $('#restart_btn');
    var messageBox = $('#message');

    var containerWidth = container.width();
    var containerHeight = container.height();
    var birdLeft = bird.position().left;
    var birdTop = 0;
    var birdVelocity = 0;
    var birdHeight = bird.outerHeight();
    var birdWidth = bird.outerWidth();

    // Cau hinh 4 level: Interval tinh bang mili-giay
    var levelSettings = [
        { minScore: 0, interval: 40, speed: 3.0, gap: 165 },
        { minScore: 5, interval: 30, speed: 3.2, gap: 158 },
        { minScore: 20, interval: 25, speed: 3.4, gap: 150 },
        { minScore: 40, interval: 20, speed: 3.6, gap: 145 }
    ];

    var score = 0;
    var levelIndex = 0;
    var gameTimer = null;
    var birdTimer = null;
    var running = false;
    var gameOver = false;
    var pipeRight = -70;
    var pipeGapTop = 145;
    var pipeGap = levelSettings[0].gap;
    var passedPipe = false;
    var bestScore = Number(localStorage.getItem('flappyBestScore') || 0);

    $('#best_score').text('BEST: ' + bestScore);

    function getLevelIndex(value) {
        if (value >= 40) return 3;
        if (value >= 20) return 2;
        if (value >= 5) return 1;
        return 0;
    }

    function randomPipePosition() {
        var minTop = 55;
        var maxTop = containerHeight - pipeGap - 95;
        pipeGapTop = Math.floor(Math.random() * (maxTop - minTop + 1)) + minTop;
        pole1.css({ height: pipeGapTop + 'px', top: 0 });
        pole2.css({ height: (containerHeight - pipeGapTop - pipeGap) + 'px', bottom: 0 });
    }

    function updateLevel() {
        var nextLevel = getLevelIndex(score);
        if (nextLevel !== levelIndex) {
            levelIndex = nextLevel;
            pipeGap = levelSettings[levelIndex].gap;
            levelBox.text('LEVEL ' + (levelIndex + 1));
            randomPipePosition();
            // Khoi dong lai vong lap voi Interval moi
            clearInterval(gameTimer);
            startGameTimer();
        }
    }

    function resetGame() {
        clearInterval(gameTimer);
        clearInterval(birdTimer);
        score = 0;
        levelIndex = 0;
        pipeRight = -70;
        passedPipe = false;
        pipeGap = levelSettings[0].gap;
        birdTop = containerHeight * 0.38;
        birdVelocity = 0;
        bird.css({ top: birdTop + 'px', left: birdLeft + 'px', transform: 'rotate(0deg)' });
        scoreBox.text('0');
        levelBox.text('LEVEL 1');
        randomPipePosition();
        pole1.css('right', pipeRight + 'px');
        pole2.css('right', pipeRight + 'px');
        $('#best_score').text('BEST: ' + bestScore);
        messageBox.hide();
        playButton.hide();
        restartButton.hide();
        running = true;
        gameOver = false;
        startBirdTimer();
        startGameTimer();
    }

    function startGameTimer() {
        if (!running) return;
        var config = levelSettings[levelIndex];
        gameTimer = setInterval(function () {
            if (!running) return;
            pipeRight += config.speed;
            pole1.css('right', pipeRight + 'px');
            pole2.css('right', pipeRight + 'px');

            // Cong diem khi chim vuot qua cap ong
            if (!passedPipe && pipeRight > containerWidth - birdLeft - birdWidth) {
                score++;
                scoreBox.text(score);
                passedPipe = true;
                updateLevel();
                if (score >= 50) {
                    finishGame(true);
                    return;
                }
            }

            // Dua cap ong moi vao khi cap cu da di qua man hinh
            if (pipeRight > containerWidth + 65) {
                pipeRight = -70;
                passedPipe = false;
                randomPipePosition();
            }

            checkCollision();
        }, config.interval);
    }

    function startBirdTimer() {
        birdTimer = setInterval(function () {
            if (!running) return;
            birdVelocity += 0.42;
            birdTop += birdVelocity;
            bird.css('top', birdTop + 'px');
            var angle = Math.max(-25, Math.min(65, birdVelocity * 5));
            bird.css('transform', 'rotate(' + angle + 'deg)');
            checkCollision();
        }, 20);
    }

    function flap() {
        if (!running) return;
        birdVelocity = -6.2;
        bird.css('transform', 'rotate(-22deg)');
    }

    function checkCollision() {
        if (!running) return;
        var birdRect = {
            left: bird.position().left + 7,
            right: bird.position().left + birdWidth - 7,
            top: bird.position().top + 6,
            bottom: bird.position().top + birdHeight - 5
        };
        var pipeLeft = containerWidth - pipeRight - 62; // doi tuong dung right trong CSS
        var pipeRightEdge = pipeLeft + 62;
        var overlapsX = birdRect.right > pipeLeft && birdRect.left < pipeRightEdge;
        if (birdRect.top <= 0 || birdRect.bottom >= containerHeight) {
            finishGame(false);
            return;
        }
        if (overlapsX && (birdRect.top < pipeGapTop || birdRect.bottom > pipeGapTop + pipeGap)) {
            finishGame(false);
        }
    }

    function finishGame(won) {
        if (!running) return;
        running = false;
        gameOver = true;
        clearInterval(gameTimer);
        clearInterval(birdTimer);
        if (score > bestScore) {
            bestScore = score;
            localStorage.setItem('flappyBestScore', bestScore);
        }
        $('#best_score').text('BEST: ' + bestScore);
        $('#message_title').text(won ? 'CHIEN THANG!' : 'GAME OVER');
        $('#message_text').html(won
            ? 'Ban da dat <b>50 diem</b> va hoan thanh ca 4 level!'
            : 'Ban dat <b>' + score + ' diem</b>. Hay thu lai nhe!');
        messageBox.show();
        restartButton.show();
    }

    // Thay thao tac nhan/tha chuot trong bai goc bang phim Arrow Down
    $(document).on('keydown', function (event) {
        if (event.code === 'ArrowDown' || event.which === 40) {
            event.preventDefault();
            if (!running && !gameOver && playButton.is(':visible')) return;
            flap();
        }
    });

    playButton.on('click', resetGame);
    restartButton.on('click', resetGame);

    randomPipePosition();
    bird.css('top', birdTop + 'px');
});
