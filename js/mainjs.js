

    let count = 0;         
    let position = "center"; // 2) موقعیت اولیه دکمه

    $("#moveBtn").click(function () {

        
        count++;
        $("#count").text(count);

        if (position === "center") {
            $("#moveBtn").addClass("moved-right").removeClass("moved-center");
            position = "right";
        }
        else if (position === "right") {
            $("#moveBtn").addClass("moved-left").removeClass("moved-right");
            position = "left";
        }
        else if (position === "left") {
            $("#moveBtn").addClass("moved-center").removeClass("moved-left");
            position = "center";
        }
     

    });

