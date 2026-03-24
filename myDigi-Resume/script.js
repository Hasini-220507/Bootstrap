$(document).ready(function(){

// Show/Hide Contact
$("#hireBtn").click(function(){
$("#contact").toggle();
});

// Hover card
$(".card").hover(
function(){ $(this).addClass("shadow-lg"); },
function(){ $(this).removeClass("shadow-lg"); }
);

// Tooltip
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
tooltipTriggerList.map(function (el) {
return new bootstrap.Tooltip(el)
})

// Popover
var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
popoverTriggerList.map(function (el) {
return new bootstrap.Popover(el)
})

});