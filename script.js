var _____WB$wombat$assign$function_____ = function (name) { return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name)) || self[name]; };
if (!self.__WB_pmw) { self.__WB_pmw = function (obj) { this.__WB_source = obj; return this; } }
{
  let window = _____WB$wombat$assign$function_____("window");
  let self = _____WB$wombat$assign$function_____("self");
  let document = _____WB$wombat$assign$function_____("document");
  let location = _____WB$wombat$assign$function_____("location");
  let top = _____WB$wombat$assign$function_____("top");
  let parent = _____WB$wombat$assign$function_____("parent");
  let frames = _____WB$wombat$assign$function_____("frames");
  let opener = _____WB$wombat$assign$function_____("opener");

  "use strict"; //Makes stuff cool so you don't mess up 
  // "use unstrict"



  function openHTML(evt, callname) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
      tabcontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
      tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    document.getElementById(callname).style.display = "block";
    evt.currentTarget.className += " active";
  }

  // Your web app's Firebase configuration
  //const listener = app.listen(process.env.PORT || 3000, function)
  var blogHash = {};
  //Enter blog name, get blog index which can be used to get stats?

  var numberOfThingsToDisplay = 10;

  //Polluting the global scope lol fix when time



  let getRewind = false;
  var numberOfPosts = 0;
  var numberOfComments = 0;
  var firstWrite = true;
  var today;
  var popPosts = [];
  var postTimes = [];
  var everything = new Set();
  var allComments = [];
  var allPosts = [];
  var allBlogStats = [];
  var successfulBlogs = [];
  var commentorsToday = [];
  var allWords = {};
  var parser = new DOMParser();

  var blogsWithNum = {};

  var order = 5;
  var tempEverything = new Set();

  var prevEverything = new Set(); //Just for reference
  var prevPostNum = 0;
  var prevCommentNum = 0;

  var postTimeChart;
  var allCommentsChart;
  var commentorToday;
  var allPostsChart;
  var grams = [];
  let starts = [];
  var multiplier = document.getElementById("multiplier").value;
  document.getElementById("multiplierText").innerHTML = "x" + multiplier

  //let mySet = ;

  // VERY COOL SET INFO
  //empty_set = new Set()
  //three_element_set = new Set([1, 1, 1, 2, 2, 3])
  //three_element_set.add(3) // still three element set

  //Yes no duplicates



  var firebaseConfig = {
    apiKey: "AIzaSyD_u_x41iqopb6dDgcuD9igICSIOXuVaJM",
    authDomain: "hthstcea.firebaseapp.com",
    databaseURL: "https://hthstcea.firebaseio.com",
    projectId: "hthstcea",
    storageBucket: "hthstcea.appspot.com",
    messagingSenderId: "948960129555",
    appId: "1:948960129555:web:2ce5b845b22df19687c5e6",
    measurementId: "G-YBEVQBQBXC"
  };

  firebase.initializeApp(firebaseConfig);
  var db = firebase.firestore();

  console.log(db)
  setUp()

  function setUp() {

    document.getElementById("multiplier").oninput = function () {
      multiplier = this.value;
      document.getElementById("multiplierText").innerHTML = "x" + multiplier

    }
    // document.getElementById("orderName").innerHTML="order: "+order;

    //   document.getElementById("order").oninput = function() {
    //     order = this.value;
    //     document.getElementById("orderName").innerHTML="order: "+order;


    //   }
    document.getElementById("defaultOpen").click();
    document.getElementById("scrollBlogs").style.webkitAnimationPlayState =
      "paused";
    whatAmIDoingWithMyLife();

    document.getElementById("current").innerHTML = "Connecting to Firebase...";

    db.collection("Everything").onSnapshot(function (querySnapshot) {
      //clean reset
      allBlogStats = [];
      tempEverything.clear();
      everything.clear();
      commentorsToday = [];
      allComments = [];
      allPosts = [];
      postTimes = [];

      for (var i = 0; i <= 23; i++) {
        postTimes.push(0);
      }

      today = new Date();
      var dd = String(today.getDate()).padStart(2, "0");
      var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
      var yyyy = today.getFullYear();

      today = mm + "/" + dd + "/" + yyyy;

      numberOfComments = 0;
      numberOfPosts = 0;
      processData(querySnapshot);
    });
  }
  function whatAmIDoingWithMyLife() {
    setTimeout(function () { document.getElementById("current").innerHTML = "Taking too long? Blame your internet. jk there's probably something wrong with the code"; }, 10000);
    // setTimeout(function(){document.getElementById("current").innerHTML="10 seconds have gone by";},10000);
    setTimeout(function () { document.getElementById("current").innerHTML = "You shouldn't be seeing this"; }, 20000);
    setTimeout(function () { document.getElementById("current").innerHTML = "Contact the dev team if this issue persists"; }, 25000);
    setTimeout(function () { document.getElementById("current").innerHTML = "there is no dev team though"; }, 30000);
    setTimeout(function () { document.getElementById("current").innerHTML = ":|"; }, 28000);
  }

  async function generate() {
    console.log(order);
    let random = Math.floor((Math.random() * grams.length));
    let curGram = Object.keys(grams)[random];
    let final = starts[Math.floor((Math.random() * starts.length))];
    console.log(starts);
    for (let i = 0; i < 1000; i++) {
      let next;
      try {
        next = grams[curGram][Math.floor((Math.random() * grams[curGram].length))]

      } catch (e) {
        break;
      }
      final += next;
      curGram = final.substring(final.length - order);
    }

    document.getElementById("generatedText").innerHTML = final;
    //$("#generatedText").text=final;
    if (final.length < 15) {
      await wait(40);
      setTimeout(generate());
    }
    console.log(final);
  }
  async function getBlogData(blogNo) {
    //console.log("running");
    var blog = blogNo.data();
    //document.getElementById("current").innerHTML="retrieving stats for "+blog.title;

    var checker = {};
    var author = "";
    if (allBlogStats[parseInt(blogNo.id)] == undefined) {
      allBlogStats[parseInt(blogNo.id)] = {};
    }

    var blog = blogNo.data();
    var blogRef = allBlogStats[parseInt(blogNo.id)];
    blogRef["blogName"] = blog.title;


    var commentsForBlog = 0;
    numberOfPosts += blog["Posts"].length;
    for (var i = 0; i < blog["Posts"].length; i++) {
      var curPost = blog["Posts"][i];
      var URL = curPost["URL"];
      var title = curPost["title"];
      var everythingRef;
      var postAuthor = curPost["author"];
      let content = curPost["content"];

      //content="short";
      for (let i = 0; i < content.length - order + 1; i++) {
        let gram = content.substring(i, i + order).toString();
        if (typeof grams[gram] != "object") {


          grams[gram] = [];
        }
        if (i == 0) {
          starts.push(gram);
        }

        grams[gram].push(content.charAt(i + order));


      }

      everythingRef = everything;

      author = postAuthor;
      everythingRef.add({
        blogNum: blogNo.id,
        postNum: i,
        type: "post",
        author: postAuthor,
        link: URL,
        date: curPost["datePosted"],
        title: title,
        excerpt: curPost["content"].split(".")[0]
      });
      // var words = curPost["content"].split(" ");
      // for(var j = 2; j<words.length; j++){
      //   var word = words[j-2].split('.').join("").split(',').join("").split(')').join("").split('(').join("").toLowerCase()+" "+words[j-1].split('.').join("").split(',').join("").split(')').join("").split('(').join("").toLowerCase()+" "+words[j].split('.').join("").split(',').join("").split(')').join("").split('(').join("").toLowerCase();
      //   if(allWords[word]==undefined){
      //     allWords[word]=1;
      //   }else{
      //   allWords[word]++;
      //   }
      // }
      if (curPost["datePosted"].split(" ")[0] == today) {
        postTimes[parseInt(curPost["datePosted"].split(" ")[1].split(":")[0])]++;
      }

      if (curPost["datePosted"].split(" ")[0].split("/")[0] == "03") {
        if (
          checker[parseInt(curPost["datePosted"].split(" ")[0].split("/")[1])] ==
          undefined
        ) {
          checker[
            parseInt(curPost["datePosted"].split(" ")[0].split("/")[1])
          ] = 1;
        } else {
          checker[parseInt(curPost["datePosted"].split(" ")[0].split("/")[1])]++;
        }
        if (allPosts[curPost["datePosted"].split(" ")[0]] == undefined) {
          allPosts[curPost["datePosted"].split(" ")[0]] = 0;
        }

        allPosts[curPost["datePosted"].split(" ")[0]]++;
      }

      //commentorsToday
      commentsForBlog += curPost["Comments"].length;
      for (var j = 0; j < curPost["Comments"].length; j++) {
        var commentStats = curPost["Comments"][j];

        if (commentStats["datePosted"].split(" ")[0].split("/")[0] == "03") {
          if (
            allComments[commentStats["datePosted"].split(" ")[0]] == undefined
          ) {
            allComments[commentStats["datePosted"].split(" ")[0]] = 0;
          }
          allComments[commentStats["datePosted"].split(" ")[0]]++;
        } else if (
          commentStats["datePosted"].split(" ")[0].split("/")[0] == "02"
        ) {
          console.log(commentStats);
        }
        if (commentStats["datePosted"].split(" ")[0] == today) {
          if (commentorsToday[commentStats["author"]] == null) {
            commentorsToday[commentStats["author"]] = 1;
          } else {
            commentorsToday[commentStats["author"]]++;
          }
        }
        if (blogRef[commentStats["datePosted"].split(" ")[0]] == undefined) {
          blogRef[commentStats["datePosted"].split(" ")[0]] = 0;
        }
        blogRef[commentStats["datePosted"].split(" ")[0]]++;
        everythingRef.add({
          blogNum: blogNo.id,
          postNum: i,
          type: "comment",
          author: commentStats["author"],
          link: URL,
          date: commentStats["datePosted"],
          title: title,
          excerpt: commentStats["content"]
        });
      }

      popPosts.push({
        title: title,
        URL: URL,
        comments: curPost["Comments"].length
      });
    }
    blogsWithNum[blog.title + "\t" + author] = blogNo.id;


    if (Object.keys(checker).length == 31) {
      successfulBlogs.push(blog.title);
    }
    numberOfComments += commentsForBlog;
    return;
  }

  async function getBlogsOtherMethod(querySnapshot) {
    //console.log(querySnapshot.docs[1].data());
    await helper(querySnapshot, async function (doc, index) {
      //console.log("new");
      if (doc.id == "MISC") {
        document.getElementById("date").innerHTML = doc.data()["lastUpdated"];
      } else {
        var blog = doc.data();
        await setTitle(index);
        //console.log("after resolve?");

        await getBlogData(doc);
        //resolve();
      }


      //this function resolves before the data is processed
    });


    //resolve();
  }
  async function helper(querySnapshot, call) {
    for (var i = 0; i < querySnapshot.docs.length; i++) {
      await (call(querySnapshot.docs[i], i));
    }
  }

  function setTitle(title) {
    return new Promise(function (resolve) {
      setTimeout(function () {

        document.getElementById("current").innerHTML =
          "Blogs processed: " + title + "/74";
        //console.log("resolved");
        resolve();
      }, 0);
    });

  }
  function updateChart(chart, xAxis, yAxis) {
    chart.config.data.labels = xAxis;
    chart.config.data.datasets.forEach(dataset => {
      dataset.data = yAxis;
    });

    chart.update();
  }

  function showIt(feedNum1) {
    document.getElementById(feedNum1).className += " show";
  }
  async function processData(querySnapshot) {
    await getBlogsOtherMethod(querySnapshot)
    // await new Promise(function(resolve){
    //   document.getElementById("current").innerHTML ="Done!"; 
    //   setTimeout(function(){resolve()},300);
    // });

    var sortable = [];
    for (var commenter in commentorsToday) {
      sortable.push([commenter, commentorsToday[commenter]]);
    }

    sortable.sort(function (a, b) {
      return b[1] - a[1];
    });

    var commentorsTodaysorted = {};
    sortable.forEach(function (item) {
      commentorsTodaysorted[item[0]] = item[1];
    });

    var allCommentsAr = [];
    Object.keys(allComments)
      .sort()
      .forEach(function (key) {
        allCommentsAr.push(allComments[key]);
      });
    var allPostsAr = [];
    Object.keys(allPosts)
      .sort()
      .forEach(function (key) {
        allPostsAr.push(allPosts[key]);
      });


    if (!firstWrite) {
      //not first write and not the same
      //prevPostNum != numberOfPosts || prevCommentNum != numberOfComments
      if (prevPostNum != numberOfPosts || prevCommentNum != numberOfComments) {
        var diff;

        startcounters(false);
        updateChart(
          allCommentsChart,
          Object.keys(allComments).sort(),
          allCommentsAr
        );
        updateChart(allPostsChart, Object.keys(allPosts).sort(), allPostsAr);

        if (!getRewind) {
          updateChart(postTimeChart, Object.keys(postTimes), postTimes);
          updateChart(
            commentorToday,
            Object.keys(commentorsTodaysorted).slice(0, 10),
            Object.values(commentorsTodaysorted).slice(0, 10)
          );
        }
        function difference(s1, s2) {
          //var test = JSON.stringify([...s1][2685]);
          let newSet = new Set();
          for (var i = 0; i < [...s1].length; i++) {
            newSet.add(JSON.stringify([...s1][i]));
          }
          s2.forEach(elem => newSet.delete(JSON.stringify(elem)));
          return newSet;
        };

        if (!getRewind) {
          diff = difference(everything, prevEverything);
          for (var i = 0; i < [...diff].length; i++) {
            if ([...diff][i] != undefined) {
              addToFeed(JSON.parse([...diff][i]));
            }
          }
        }

      }
    } else {
      startcounters(true);
      firstWrite = false;

      $(function () {
        $("#BlogSearch").autocomplete({
          source: Object.keys(blogsWithNum),
          minLength: 0,

          select: function (eee, ui) {
            var blogID = blogsWithNum[ui.item.value];
            var posts = 0;

            for (var i = 0; i < [...everything].length; i++) {
              if ([...everything][i]["blogNum"] == blogID) {

                if ([...everything][i]["type"] == "post") {
                  posts++;
                  //console.log([...everything][i]);
                }

              }
            }
            document.getElementById("posts").innerHTML += posts;
            //console.log();
          }

        });
      });


      for (var bl in successfulBlogs) { //the cool thing
        var node = document.createElement("SPAN");
        node.innerHTML = successfulBlogs[bl];
        node.classList.add("item");
        document.getElementById("menu").appendChild(node);
      }
      var everythingSort = Array.from(everything).sort(function (a, b) {
        return new Date(b.date).valueOf() - new Date(a.date).valueOf();
      });
      var temp = 0;
      var i = 0;


      while (temp < numberOfThingsToDisplay) {
        var curElement = Object.values(everythingSort)[i];
        if (new Date(curElement.date).valueOf() < Date.now()) {
          addToFeed(curElement);

          temp++;
        }
        i++;
      }
      showPage();

      popPosts.sort(function (a, b) {
        return b.comments - a.comments;
      });

      var allCommentsRef = document
        .getElementById("allComments")
        .getContext("2d");
      var allPostsRef = document.getElementById("allPosts").getContext("2d");


      allCommentsChart = new Chart(allCommentsRef, {
        type: "bar",
        data: {
          labels: Object.keys(allComments).sort(),
          datasets: [
            {
              label: "# of Comments",
              data: allCommentsAr,
              backgroundColor: "#42c4e1",
              borderColor: "#ffffff",
              borderWidth: 0
            }
          ]
        },
        options: {
          animation: {
            duration: 3000
          },
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            xAxes: [
              {
                gridLines: {
                  drawBorder: false,
                  display: false
                },
                ticks: {
                  min: 0,
                  display: false
                }
              }
            ],
            yAxes: [
              {
                gridLines: {
                  drawBorder: false,
                  display: false
                },
                ticks: {
                  min: 20,
                  display: false
                }
              }
            ]
          },
          legend: {
            display: false
          }
          // options: {
          //   legend: {
          //     display: false
          //   },
          //   tooltips: {
          //     callbacks: {
          //       label: function(tooltipItem) {
          //         console.log(tooltipItem);
          //         return tooltipItem.yLabel;
          //       }
          //     }
          //   }
          // }
        }
      });
      allPostsChart = new Chart(allPostsRef, {
        type: "line",
        data: {
          labels: Object.keys(allPosts).sort(),
          datasets: [
            {
              label: "Posts written",
              fill: true,
              backgroundColor: "#a1d99b",
              pointRadius: 0,
              data: allPostsAr,
              backgroundColor: "#38897c",
              borderColor: "#ffffff",

              borderWidth: 2
            }
          ]
        },
        options: {
          animation: {
            duration: 3000
          },
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            xAxes: [
              {
                gridLines: {
                  drawBorder: false,
                  display: false
                },
                ticks: {
                  min: 0,
                  display: false
                }
              }
            ],
            yAxes: [
              {
                gridLines: {
                  drawBorder: false,
                  display: false
                },
                ticks: {
                  min: 40,
                  display: false
                }
              }
            ]
          },
          options: {
            responsive: true,
            elements: {
              pointHitDetectionRadius: 100,

              pointDotStrokeWidth: 8,

              pointRadius: 0
            },
            layout: {
              padding: {}
            }
          },
          legend: {
            display: false
          },
          hover: {
            mode: "nearest",
            axis: 'x',
            intersect: false
          },
          //   tooltips: {
          //    mode: 'x',
          //    intersect: false
          // },
        }
      });
      makeLiveFeedCharts();
      document.getElementById("scrollBlogs").style.webkitAnimationPlayState =
        "running";
      $("#scrollBlogs").hover(
        function () {
          $(this).css("animation-play-state", "paused");
        },
        function () {
          $(this).css("animation-play-state", "running");
        }

      );
    }


    prevPostNum = numberOfPosts;
    prevCommentNum = numberOfComments;
    prevEverything = new Set(everything);


  }
  function makeLiveFeedCharts() {
    var postTimeChartRef = document
      .getElementById("postTimes")
      .getContext("2d");
    var commentorDailyChartRef = document
      .getElementById("dailyCommentors")
      .getContext("2d");
    var sortable = [];
    for (var commenter in commentorsToday) {
      sortable.push([commenter, commentorsToday[commenter]]);
    }


    sortable.sort(function (a, b) {
      return b[1] - a[1];
    });
    var commentorsTodaysorted = {};

    sortable.forEach(function (item) {
      commentorsTodaysorted[item[0]] = item[1];
    });

    postTimeChart = new Chart(postTimeChartRef, {
      type: "bar",
      data: {
        labels: Object.keys(postTimes),
        datasets: [
          {
            label: "aaa",
            data: postTimes,
            backgroundColor: "rgba(255, 99, 132, 0.2)",
            borderColor: "rgba(255, 99, 132, 1)",
            borderWidth: 1
          }
        ]
      },
      options: {
        animation: {
          duration: 3000
        },
        responsive: true,

        maintainAspectRatio: false,
        scales: {
          yAxes: [
            {
              label: "hourPosted",
              ticks: {
                beginAtZero: true
              }
            }
          ]
        }
      }
    });
    commentorToday = new Chart(commentorDailyChartRef, {
      type: "horizontalBar",
      data: {
        labels: Object.keys(commentorsTodaysorted).slice(0, 10),
        datasets: [
          {
            label: "# of Comments",
            data: Object.values(commentorsTodaysorted).slice(0, 10),
            backgroundColor: "rgba(255, 99, 132, 0.2)",
            borderColor: "rgba(255, 99, 132, 1)",
            borderWidth: 1
          }
        ]
      },
      options: {
        animation: {
          duration: 3000
        },
        responsive: true,

        maintainAspectRatio: false,
        scales: {
          xAxes: [
            {
              ticks: {
                min: 0
              }
            }
          ]
        }
      }
    });
  }
  function addToFeed(curElement) {
    var time = new Date(curElement.date).valueOf();
    var found = false;
    //console.log(document.getElementById("list").getElementsByTagName("li").length)  
    var template = document.querySelector("#liveFeedTemplate");
    var clone = template.content.cloneNode(true);

    if (curElement.type == "post") {
      clone.querySelector("#image").src =
        "https://web.archive.org/web/20250704204143/https://cdn.glitch.com/ec39129d-ceb7-4a5c-8204-3b8465010fc6%2Fdocument_file_paper_page-03-512.png?v=1585696430420";
      clone.querySelector("#title").textContent =
        curElement.author +
        " posted " +
        curElement.title +
        " at " +
        curElement.date;
      clone.querySelector("#text").innerHTML = new XMLSerializer().serializeToString(parser.parseFromString(curElement.excerpt, 'text/html'));
    } else {
      clone.querySelector("#title").textContent =
        curElement.author +
        " wrote a comment on " +
        curElement.title +
        " at " +
        curElement.date;
      clone.querySelector("#text").textContent = curElement.excerpt;
    }
    //console.log(new Date(curElement.date).valueOf())
    //clone.querySelector("#outer").id = (time+" "+"2");
    var failed = 0;

    for (var i = 0; i < document.getElementById("list").getElementsByTagName("li").length; i++) {
      if (time >= document.getElementById("list").getElementsByTagName("li")[i].id.split(" ")[0]) {
        while (document.getElementById(time + " " + failed.toString(10)) != undefined) {
          failed++;

        }


        found = true;
        console.log('the magic is happening')
        break;
      }
    }
    clone.querySelector("#outer").id = (time + " " + failed.toString(10));

    if (!found) {
      document.getElementById("list").appendChild(clone);
    } else {
      document.getElementById("list").insertBefore(clone, document.getElementById("list").getElementsByTagName("li")[i]);
    }
    //console.log(clone);
    setTimeout(
      showIt.bind(this, time + " " + failed.toString(10)),
      100
    );
  }
  function shuffle(array) { //Taken from stack overflow because I'm lazy lol
    var currentIndex = array.length, temporaryValue, randomIndex;

    // While there remain elements to shuffle...
    while (0 !== currentIndex) {

      // Pick a remaining element...
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex -= 1;

      // And swap it with the current element.
      temporaryValue = array[currentIndex];
      array[currentIndex] = array[randomIndex];
      array[randomIndex] = temporaryValue;
    }

    return array;
  }
  function stop() {
    getRewind = false;
    document.getElementById("rewind").onclick = rewind;
    document.getElementById("rewind").innerHTML = "Rewind";

  }
  function returnToLive() {
    //TODO
  }
  async function rewind() {
    //3/5/2020 15:30

    var moddedEverything = Array.from(everything).sort(function (a, b) {
      return -1 * (new Date(b.date).valueOf() - new Date(a.date).valueOf());
    });
    var rightNow = new Date();


    var date = new Date(document.getElementById("start").value + " " + document.getElementById("time-start").value);
    var dateFormatted;

    if (date.valueOf() != date.valueOf()) {
      console.log("INVALID");
      document.getElementById("rewindText").innerHTML =
        "Please enter a valid input";
      getRewind = false;
    } else {
      //Commencing switch
      console.log("got here");
      document.getElementById("list").innerHTML = '';
      getRewind = true;
      document.getElementById("rewind").onclick = stop;
      document.getElementById("rewind").innerHTML = "Change date";
    }
    while (getRewind) {
      //console.log(date);

      var dd = String(date.getDate()).padStart(2, "0");
      var mm = String(date.getMonth() + 1).padStart(2, "0"); //January is 0!
      var yyyy = date.getFullYear();
      if (dateFormatted != mm + "/" + dd + "/" + yyyy) {
        commentorsToday = [];
        postTimes = [];
        updateChart(
          commentorToday,
          [],
          []
        );
        updateChart(postTimeChart, Object.keys(postTimes), postTimes);

        for (var i = 0; i <= 23; i++) {
          postTimes.push(0);
        }
      }
      dateFormatted = mm + "/" + dd + "/" + yyyy;


      document.getElementById("rewindText").innerHTML = "Simulated time: " + date;

      if (date.valueOf() > rightNow.valueOf()) {
        document.getElementById("rewindText").innerHTML =
          "Stopping... Simulated time is now current time and the rewind function either stops or multiplier is turned down to 1";
        stop();
        break;
      }

      // if (!getRewind) {
      // }
      // getRewind = true;
      //console.log(document.getElementById("start").value);
      var index = moddedEverything.length;
      for (var i in moddedEverything) {
        //console.log(new Date(moddedEverything[i].date).valueOf());
        if (
          new Date(moddedEverything[i].date).valueOf() >
          date.valueOf()
        ) {
          index = i;
          break;
        }
      }
      var cutOut = moddedEverything.splice(0, parseInt(index));

      //console.log(cutOut);


      if (cutOut.length > 0) {
        console.log(cutOut);
        var j = 0;
        while (j != cutOut.length && j <= numberOfThingsToDisplay) {
          addToFeed(cutOut[cutOut.length - 1 - j]);
          j++;
        }

        console.log(cutOut);
        cutOut.forEach(function (cut) {
          if (cut["date"].split(" ")[0] == dateFormatted) {

            if (cut["type"] == "post") {
              postTimes[parseInt(cut["date"].split(" ")[1].split(":")[0])]++;
              updateChart(postTimeChart, Object.keys(postTimes), postTimes);

            } else {
              if (commentorsToday[cut["author"]] == null) {
                commentorsToday[cut["author"]] = 1;
              } else {
                commentorsToday[cut["author"]]++;
              }
            }
          }
        });
        var sortable = [];
        for (var commenter in commentorsToday) {
          sortable.push([commenter, commentorsToday[commenter]]);
        }

        sortable.sort(function (a, b) {
          return b[1] - a[1];
        });

        var commentorsTodaysorted = {};
        sortable.forEach(function (item) {
          commentorsTodaysorted[item[0]] = item[1];
        });

        updateChart(
          commentorToday,
          Object.keys(commentorsTodaysorted).slice(0, 10),
          Object.values(commentorsTodaysorted).slice(0, 10)
        );
      }

      //       if(cutOut.length>0){
      //         //Update and add things to everything
      //         //First run stuff? Ok


      //       }
      date.setTime(date.valueOf() + 50 * multiplier);
      //console.log(date);
      await wait(50);


      //console.log(moddedEverything);
      //console.log(cutOut)
    }

  }
  function wait(m) {
    return new Promise(function (resolve) {

      setTimeout(function () {
        resolve();
        //console.log('heey')
      }, m);
    })
  }
  function showPage() {
    document.getElementById("loadingScreen").style.display = "none";
    document.getElementById("myDiv").style.display = "block";
  }

}
/*
     FILE ARCHIVED ON 20:41:43 Jul 04, 2025 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 02:19:00 Aug 20, 2025.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.908
  exclusion.robots: 0.021
  exclusion.robots.policy: 0.009
  esindex: 0.014
  cdx.remote: 6.966
  LoadShardBlock: 90.981 (3)
  PetaboxLoader3.datanode: 80.172 (5)
  PetaboxLoader3.resolve: 79.821 (2)
  load_resource: 73.596
  loaddict: 13.857
*/