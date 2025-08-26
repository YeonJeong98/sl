var swiper = new Swiper(".mainpage4", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 5,
    initialSlide: 3,
    mousewheel: true,
    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
    },
    pagination: {
        el: ".swiper-pagination",
        type: "progressbar",
    },
});

$(function () {
    // 메뉴 이벤트
    $('.menubtn').click(function () {
        $('.circle').addClass('on')
        $('.hiddenmenu').delay(500).fadeIn()
        $('body').css({
            overflow: 'hidden'
        })
    })
    $('.xbtn').click(function () {
        $('.hiddenmenu').fadeOut()
        $('.circle').removeClass('on')
        $('body').css({
            overflow: 'auto'
        })
    })
    $('.hiddenmenu nav>ul>li').mouseenter(function () {
        $('.hiddenmenu nav>ul>li>ul').removeClass('on')
        $(this).find('ul').addClass('on')
        $('.hiddenmenu nav>ul>li').removeClass('on')
        $(this).addClass('on')
        if ($(this).index() == 2) {
            $('.hiddenmenu .swiper').addClass('on')
        } else {
            $('.hiddenmenu .swiper').removeClass('on')
        }
        if ($(this).index() == 3) {
            $('.hiddenmenu .car_box').addClass('on')
        } else {
            $('.hiddenmenu .car_box').removeClass('on')
        }
        if ($(this).index() == 4) {
            $('.svbg').addClass('on')
        } else {
            $('.svbg').removeClass('on')
        }

    })


    // 메인1 검색창 선택 효과
    var sNum = ["s0", "s1", "s2", "s3", "s4", "s5"]
    $('.main1 nav>ul li').click(function () {
        $('.main1 nav>ul li').removeClass('on')
        $(this).addClass('on')
        let idx = $(this).index()
        let sClass = sNum[idx]
        $('.main1 nav ul').removeClass()
        $('.main1 nav ul').addClass(sClass)
    })
    // 성공햇닷^^~



    // 클릭 시 저장 토글
    $('.bookmark_hover').click(function (e) {
        e.preventDefault()
        const hoverImg = $(this)
        const defaultImg = hoverImg.siblings('.bookmark_default')
        const storage = hoverImg.closest('.storage')
        const bmCountEl = storage.find('.bm_count')
        let count = parseInt(bmCountEl.text(), 10)
        const isSaved = storage.attr('data-saved') === 'true'

        if (isSaved) {
            // 저장 해제
            hoverImg.attr('src', 'img/bookmark_w.png')
            defaultImg.attr('src', 'img/bookmark_b.png')
            storage.attr('data-saved', 'false')

            // 숫자 감소
            count = Math.max(count - 1, 0)
        } else {
            // 저장
            hoverImg.attr('src', 'img/full_w.png')
            defaultImg.attr('src', 'img/full_b.png')
            storage.attr('data-saved', 'true')

            // 숫자 증가
            count += 1
        }

        bmCountEl.text(count)
    })

    // 마우스가 li 영역에서 떠날 때
    $('.cm_box1 li').mouseleave(function () {
        const storage = $(this).find('.storage')
        const hoverImg = storage.find('.bookmark_hover')
        const defaultImg = storage.find('.bookmark_default')
        const isSaved = storage.attr('data-saved') === 'true'

        if (isSaved) {
            hoverImg.attr('src', 'img/full_b.png')
            defaultImg.attr('src', 'img/full_b.png')
        } else {
            hoverImg.attr('src', 'img/bookmark_b.png')
            defaultImg.attr('src', 'img/bookmark_b.png')
        }
    })

    // 마우스가 li 영역에 들어올 때
    $('.cm_box1 li').mouseenter(function () {
        const storage = $(this).find('.storage')
        const hoverImg = storage.find('.bookmark_hover')
        const defaultImg = storage.find('.bookmark_default')
        const isSaved = storage.attr('data-saved') === 'true'

        if (isSaved) {
            hoverImg.attr('src', 'img/full_w.png')
            defaultImg.attr('src', 'img/full_w.png')
        } else {
            hoverImg.attr('src', 'img/bookmark_w.png')
            defaultImg.attr('src', 'img/bookmark_w.png')
        }
    })

    // 고탑
    $(window).scroll(function () {
        if ($(this).scrollTop() > 600) {
            $('.go_top').show();
        } else {
            $('.go_top').hide();
        }
    });
    $('.go_top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 600);
        return false;
    });

    // $('a').click(function (e) {
    //     e.preventDefault()
    // })


    // 서브페이지
    $('p.off').click(function () {
        $(this).toggleClass('on')
    })

    $('.pop').click(function () {
        $('.popup').addClass('on')
        $('body').css({
            overflow: 'hidden'
        })
    })
    $('.xbtn2, .submitbtn').click(function () {
        $('.popup').removeClass('on')
        $('body').css({
            overflow: 'auto'
        })
    })
    $('.popup .popup-box .scroll p.btn').click(function () {
        $(this).toggleClass('on')
    })
    $('.popup .popup-box .scroll .flex.btn .left').click(function () {
        $('.popup .popup-box .scroll .flex.btn').removeClass('right')
        $('.popup .popup-box .scroll .flex.btn').addClass('left')
        $('.right').removeClass('on')
        $('.left').addClass('on')
    })
    $('.popup .popup-box .scroll .flex.btn .right').click(function () {
        $('.popup .popup-box .scroll .flex.btn').removeClass('left')
        $('.popup .popup-box .scroll .flex.btn').addClass('right')
        $('.right').addClass('on')
        $('.left').removeClass('on')
    })

    $('.grid-item.image-item').mouseenter(function () {
        $(this).addClass('on')
    })
    $('.grid-item.image-item').mouseleave(function () {
        let _this = this
        setTimeout(function () {
            $(_this).removeClass('on');
        }, 1800)
    })


    //서브 숫자
    $(function () {
        const buttons = $('.number button')
        const arrowLeft = $('.arrow-left')
        const arrowRight = $('.arrow-right')

        //초기 세팅
        buttons.removeClass('active')
        buttons.first().addClass('active')
        arrowLeft.css('opacity', '0.3')
        arrowRight.css('opacity', '1')

        buttons.on('click', function () {
            const index = buttons.index(this)

            buttons.removeClass('active')
            $(this).addClass('active')

            if (index === 0) {
                arrowLeft.css('opacity', '0.3')
                arrowRight.css('opacity', '1')
            } else if (index === buttons.length - 1) {
                arrowRight.css('opacity', '0.3')
                arrowLeft.css('opacity', '1')
            } else {
                arrowLeft.css('opacity', '1')
                arrowRight.css('opacity', '1')
            }
        });
    });


    // // 링크 연결
    // $('.searchbox button').click(function(){
    //     window.location.href = "../index_sub.html";
    // })
    // $('header .logo img, header .logo h1').click(function(){
    //     window.location.href = "../index.html";
    // })
})