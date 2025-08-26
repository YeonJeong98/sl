$(function () {
    // main2 슬라이드
    $('.pagination>div').click(function () {
        $('.pagination>div').removeClass('on')
        $(this).addClass('on')
        let idx = $(this).index()
        $('.main2 .left>ul>li').removeClass('on')
        $('.main2 .left>ul>li').eq(idx).addClass('on')
        if (idx == 0 || idx == 1) {
            $('.main2 .right').removeClass('move')
        } else if (idx == 2 || idx == 3) {
            $('.main2 .right').addClass('move')
        }
        $('.main2 .right ul li').removeClass('on')
        $('.main2 .right ul li').eq(idx).addClass('on')
    })
    $('.main2 .right ul li').click(function () {
        $('.main2 .right ul li').removeClass('on')
        $(this).addClass('on')
        let idx = $(this).index()
        $('.main2 .left>ul>li').removeClass('on')
        $('.main2 .left>ul>li').eq(idx).addClass('on')
        $('.pagination>div').removeClass('on')
        $('.pagination>div').eq(idx).addClass('on')
        if (idx == 0 || idx == 1) {
            $('.main2 .right').removeClass('move')
        } else if (idx == 2 || idx == 3) {
            $('.main2 .right').addClass('move')
        }
    })
})