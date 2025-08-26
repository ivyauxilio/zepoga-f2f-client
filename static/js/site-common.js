let Common = {
  Random: function (length) {
    length = Common.IsNumber(Common.CheckIsNullAndReplace(length, 32));
    if (length > 32 || length == 0) {
      length = 32;
    }
    let d = new Date().getTime();
    let uuid = "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".slice(0, length).replace(/[xy]/g, function (c) {
      let r = (d + Math.random() * 16) % 16 | 0;
      d = Math.floor(d / 16);
      return (c == "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
    return uuid;
  },
  GetObjectValue: function (obj, query) {
    try {
      return obj[query];
    } catch (e) {
    }
    return '';
  },
  IsValidUpload: function (_file, fileName) {
    let result = {
      status: true,
      message: ""
    };
    ;
    try {
      let fileSize = Common.IsNumber(_file.data('file-size'));
      let fileMaxSize = Common.IsNumber(_file.data('max-file-size'));
      let allowExtension = _file.data('allow-extension');
      if (CheckIsNotNull(allowExtension)) {
        let foundExtension = allowExtension.split(',').
          where(ee => CheckIsNotNull(ee)).
          where(ee => ee.toLowerCase() == fileName.SaveSplitAndGetValue('.', 1).toLowerCase());
        if (foundExtension.haveNoData()) {
          result.status = false;
          result.message = `Please upload the correct format, such as ${allowExtension}. The current format is invalid.`;
        }
        else if (fileMaxSize > 0 &&
          fileSize > 0 &&
          fileSize >= fileMaxSize) {
          result.status = false;
          result.message = `Your file size needs to be more significant to upload. Please reduce the size or change the file. The maximum file size should be less than ${(Common.IsNumber(fileMaxSize / 1024).toFixed(2))} MB.`;
        }
      }
    } catch (ee) {
      result.status = false;
      result.message = 'Something went wrong.';
    }
    return result;
  },
  UploadFileAndSet: function (obj) {
    try {
      ;
      obj.data('file-name', '');
      obj.data('file-data', '');
      obj.data('file-size', '');
      var file = obj[0].files[0];
      var reader = new FileReader();
      reader.onload = function (evt) {
        obj.data('file-name', `${obj[0].files[0].name}`);
        obj.data('file-size', `${(Common.IsNumber(obj[0].files[0].size) / 1024)}`);
        obj.data('file-data', evt.target.result.split(",")[1]);
        let result = Common.IsValidUpload(obj, obj.data('file-name'));
        if (!result.status) {
          alert(result.message);
          obj.data('file-name', '');
          obj.data('file-size', '');
          obj.data('file-data', '');
        }
        else if (CheckIsNotNull(obj.data('image-id'))) {
          $(`#${obj.data('image-id')}`).attr('src', evt.target.result);
        }
        console.log(JSON.stringify(obj.data()));
      }
      reader.readAsDataURL(obj[0].files[0])
      reader.onerror = function (evt) {
      }
    } catch (e) {
    }
  },
  // THE SOLE PURPOSE OF USING THIS METHOD IS TO VALIDATE THE FORM IN THE GIVEN CONDITIONS.
  /*
   * use class name to perform actions on each controls. '.validate'
   *
   *The following is a list of the validation checks:
  ==> data-is-required:
          determining if an element is necessary and, if so, determining whether its value is null
      Example:
          data-is-required="true" || data-is-required="false" default = false

  ==> data-regex:
          Checking the element's "regex" property and, if it does, determining if the value complies with the given regex
      Example:
          data-regex='^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$';

  ==> data-min-length || data-max-length  :
          Checking the element's "max-length" and "min-length" data properties to see whether they exist and, if so, if their values fall within the given range
      Example:
          data-min-length="3" || data-max-length="6" both property is optional. means unlimited

  ==> data-min-value || data-max-value && type='number':
          determining if the element is of the "number" data type and, if it is, determining whether its value is within the parameters of the "max-value" and "min-value" data attributes.
      Example:
          data-min-value="3" || data-max-value="6" both property is optional. means unlimited

  ==> type='password' && data-confirm-password
          determining if the element is of the "password" data type and, if it is, comparing its value to the portion given by the data property "confirm-password".
      Example:
          data-confirm-password="#ConfirmPasswordId"

  ==> data-message:
          Using the data-message functionality, programmers may create a unique error message in the event of an unforeseen circumstance.
      Example:
          data-message="This is custom message"


  ==> data-name:
          This function allows the programmer to give each message a special name.
      Example:
          data-name="First Name"

  ==> data-allow-extension:
          This property enables developers to validate uploaded files to prevent the presence of incorrect files on the server.
      Example:
          data-allow-extension='pdf,jpg,png,jpeg'

  ==> data-max-file-size:
          This property stops users from uploading files that are too large to the server..
      Example:
          data-max-file-size='1024'
      Note:
          Value should be in MEGABYTES format

  The function returns the result object, which has a "status" property that is set to "true" in the event that all validation checks succeed and "false" in the event that any of them do not. The result object's "message" field is set to an error message outlining the validation mistake.

   * */
  IsValid: function (form) {
    let result = {
      status: true,
      message: ""
    };
    try {
      let validate = form.find('.validate');
      if (validate.length > 0) {
        validate.each(function () {
          let obj = $(this);

          var errorDiv = form.find(`#${obj.attr('id')}-div`);
          if (errorDiv.length > 0) {
            errorDiv.remove();
          }
          const name = CheckIsNullAndReplace(obj.data('name'), obj.attr('id'));
          let status = true;
          let message = "";
          let isRequired = CheckIsNullAndReplace(obj.data('is-required'), false);
          let type = CheckIsNullAndReplace(obj.attr('type'), 'text');

          /*WHEN YOU WANT TO APPLY REGEX YOU NEEED THIS PROPERTIES*/
          let regex = CheckIsNullAndReplace(obj.attr('regex'), '');

          /*WHEN YOU WANT TO SET MAXIMUM AND MINIMUM LENGTH YOU NEEED THIS PROPERTIES
          THIS PROPERTY VALUE WORKS ONLY TYPE TEXT OR PASSWORD ONLY
          */
          let maxLength = obj.data('max-length');
          let minLength = obj.data('min-length');


          /*WHEN YOU WANT TO MAXIMUM AND MINIMUM VALUE IN NUMBERS
           * THIS CONDITIONS WORKS ONLY IN TYPE NUMBER ONLY*/
          let maxValue = obj.data('max-value');
          let minValue = obj.data('min-value');

          if (isRequired && CheckIsNull(obj.val())) {
            status = false;
            message = `${name} field is requried.`;
          }

          if (status) {
            /* WRITE ALL CONDITION AHEAD OF THIS LINES */
            /// REGION  REGEX
            if (status && CheckIsNotNull(obj.data('regex'))) {
              if (CheckIsNull(obj.data('regex-sample'))) {
                status = false;
                message = "Developer provide regex sample to ease of use for end user.";
              }
              else {
                let regex = new RegExp(obj.data('regex'));
                status = regex.test(obj.val());
                if (!status) {
                  message = `${name} should be something like *${obj.data("regex-sample")}* `;
                }
              }
            }
            //END REGION REGEX

            // REGION MIN LENGTH
            if (status) {
              if (CheckIsNotNull(maxLength)) {
                if (obj.val().length > maxLength) {
                  status = false;
                  message = `${name} length must be lessthen ${maxLength} length`;
                }
              }
              if (CheckIsNotNull(minLength)) {
                if (obj.val().length < minLength) {
                  status = false;
                  message = `${name} length must be greater then ${minLength} length`;
                }
              }
            }
            // END REGION LENGTH

            ///REGION NUMBER VALUES
            /// BUT THIS CONDITION OWRKS ONLY NUMBER FORMAT
            if (status && type == 'number') {
              if (CheckIsNotNull(maxValue)) {
                if (obj.val() > maxValue) {
                  status = false;
                  message = `${name} must be lessthen ${maxValue}`;
                }
              }
              if (CheckIsNotNull(minValue)) {
                if (obj.val() < minValue) {
                  status = false;
                  message = `${name} must be greater then ${minValue}`;
                }
              }
            }
            /// END REGION LENGTH

            ///REGION PASSWORD
            if (status && type == 'password') {
              let ConfirmPassword = $(`${obj.data('confirm-password')}`);
              if (ConfirmPassword.length > 0) {
                status = (obj.val() == ConfirmPassword.val());
                if (!status) {
                  message = "Password and confirm password must be equal";
                }
              }
              ///END REGION PASSWORD
            }
            /// END REGION PASSWORD

            ///REGION FILE UPLOAD
            let fileName = obj.data('file-name');
            if (status && type == 'file' && CheckIsNotNull(fileName)) {
              let d = Common.IsValidUpload(obj, fileName);
              status = d.status;
              message = d.message;
            }
            ///END REGION FILE UPLOAD


            ///REGION  VALDIATE TIME
            if (status && obj.data('is-time')) {
              let _endTime = Common.IsNumber(obj.val().ConvertToMinutes());
              if (Common.CheckIsNotNull(obj.data('start-time-id'))) {
                let startTimeId = form.find(obj.data('start-time-id'));
                if (startTimeId.length == 0) {
                  status = false;
                  message = `${obj.data('start-time-id')} id is not found. Please loot at this`;
                }
                else {
                  let _startTime = Common.IsNumber(startTimeId.val().ConvertToMinutes());
                  if (_startTime > _endTime) {
                    status = false;
                    message = "End time must be greater then start time.";
                  }
                }
              }
            }
            ///END REGION VALIDATE TIME
          }

          if (!status) {
            obj.after(`<div id='${obj.attr('id')}-div' style="color: #aa0202;text-align: left;font-weight: 500;;">${CheckIsNullAndReplace(obj.data('message'), message)}</div >`);
            result.status = status;
          }
        });
      }
    }
    catch (e) {
      result.status = false;
      result.message = e.message;
    }
    return result;
  },
  CheckIsNull: function (_value) {
    try {
      _value = _value.toString();
      _value = _value.trim();
      return _value == null ||
        typeof _value == "undefined" ||
        _value == "null" ||
        _value.length == 0
        ? true
        : false;
    } catch (e) {
      return true;
    }
  },
  CheckIsNotNull: function (_value) {
    return !Common.CheckIsNull(_value)
  },
  CheckIsNullAndReplace: function (_value, _replace) {
    return !Common.CheckIsNull(_value) ? _value : _replace
  },
  IsNumber: function (n) {
    try {
      if (isNaN(n))
        return 0;
      else
        return Number(n);
    } catch (e) {
      return 0;
    }
  },
  isNumber: function (n) {
    return Common.IsNumber(n);
  },
  GetUploadPath: function (_uploadPath) {
    if (_uploadPath == UploadPath.Packages)
      return "Packages";
    if (_uploadPath == UploadPath.Sponsor)
      return "Sponsor";
    if (_uploadPath == UploadPath.CompanyCover)
      return "CompanyCover";
    if (_uploadPath == UploadPath.CompanyLogo)
      return "CompanyLogo";
    if (_uploadPath == UploadPath.None)
      return "Logs";
  },
  GeteDescriptionName: function (_desc) {
    if (_desc == ConstantDescription.None)
      return "None";
    if (_desc == ConstantDescription.Welcome_Message)
      return "Welcome Message";
    if (_desc == ConstantDescription.F2F_Meetings)
      return "F2F Meetings";
    if (_desc == ConstantDescription.Speaker_Presentation)
      return "Speaker Presentation";
    if (_desc == ConstantDescription.Panel_Discussion)
      return "Panel Discussion";
    if (_desc == ConstantDescription.QandA)
      return "Question & Answer";
    if (_desc == ConstantDescription.Free_Time)
      return "Free Time";
    if (_desc == ConstantDescription.Leisure_Event_Sport)
      return "Leisure Event Sport";
    if (_desc == ConstantDescription.Breakfast)
      return "BreakFast";
    if (_desc == ConstantDescription.Lunch)
      return "Lunch";
    if (_desc == ConstantDescription.Tea)
      return "Tea";
    if (_desc == ConstantDescription.Dinner)
      return "Dinner";
    if (_desc == ConstantDescription.Break)
      return "Break";
    if (_desc == ConstantDescription.Closing_Message)
      return "Closing Message";
    if (_desc == ConstantDescription.Opening_Ceremony)
      return "Opening Ceremony";
  },
  NumberFormat: function (_number) {
    try {
      return (Common.IsNumber(_number).toLocaleString('en-US', { style: 'decimal', useGrouping: true }));
    } catch (e) {
      return '0.00';
    }
  },
  DisplayDate: function (query) {
    try {
      var objdate = new Date(query);
      return moment(objdate).format(SiteConstant.DefaultDateFormat)
    } catch (e) {
      return '';
    }
  },
  Split: function (query) {
    return `${query}`.split(SiteConstant.Splitter);
  },
  GetRandomNumber: function (min, max) {
    min = Common.IsNumber(Common.CheckIsNullAndReplace(min, 1));
    max = Common.IsNumber(Common.CheckIsNullAndReplace(max, 200));
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  GetRandomTitle: function () {
    const jobTitles = [
      "Accountant",
      "Advertising Manager",
      "Art Director",
      "Bank Teller",
      "Brand Manager",
      "Business Analyst",
      "Business Development Manager",
      "Buyer",
      "Call Center Representative",
      "Chief Financial Officer (CFO)",
      "Chief Information Officer (CIO)",
      "Chief Marketing Officer (CMO)",
      "Chief Operating Officer (COO)",
      "Civil Engineer",
      "Client Services Manager",
      "Commercial Real Estate Agent",
      "Computer Programmer",
      "Construction Manager",
      "Content Manager",
      "Copywriter",
      "Corporate Trainer",
      "Cost Accountant",
      "Customer Service Manager",
      "Data Analyst",
      "Database Administrator",
      "Dental Assistant",
      "Dental Hygienist",
      "Dentist",
      "Digital Marketing Manager",
      "Digital Project Manager",
      "Director of Marketing",
      "Director of Sales",
      "Electrical Engineer",
      "Elementary School Teacher",
      "Event Planner",
      "Executive Assistant",
      "Executive Chef",
      "Fashion Designer",
      "Financial Analyst",
      "Financial Planner",
      "Food Service Manager",
      "Front-End Developer",
      "Full Stack Developer",
      "Fundraiser",
      "Game Designer",
      "General Manager",
      "Graphic Designer",
      "Healthcare Administrator",
      "Human Resources Coordinator",
      "Human Resources Manager",
      "Industrial Designer",
      "Information Security Analyst",
      "Inside Sales Representative",
      "Insurance Agent",
      "Interior Designer",
      "IT Manager",
      "Java Developer",
      "Journalist",
      "Lawyer",
      "Legal Secretary",
      "Logistics Manager",
      "Maintenance Technician",
      "Management Consultant",
      "Marketing Analyst",
      "Marketing Coordinator",
      "Marketing Director",
      "Marketing Manager",
      "Medical Assistant",
      "Medical Billing Specialist",
      "Medical Office Manager",
      "Medical Technologist",
      "Meeting and Convention Planner",
      "Middle School Teacher",
      "Mobile Developer",
      "Network Administrator",
      "Nurse Practitioner",
      "Occupational Therapist",
      "Office Manager",
      "Operations Manager",
      "Optometrist",
      "Payroll Administrator",
      "Pharmaceutical Sales Representative",
      "Pharmacist",
      "Physical Therapist",
      "Physician Assistant",
      "Product Manager",
      "Program Manager",
      "Project Manager",
      "Public Relations Manager",
      "Real Estate Agent",
      "Real Estate Appraiser",
      "Registered Nurse",
      "Sales Manager",
      "Sales Representative",
      "School Counselor",
      "Senior Software Engineer",
      "Social Media Manager",
      "Software Developer",
      "Software Engineer",
      "Software Quality Assurance Engineer",
      "Speech-Language Pathologist",
      "Supply Chain Manager",
      "Surgeon",
      "Systems Administrator",
      "Teacher Assistant",
      "Technical Writer",
      "UI/UX Designer",
      "User Experience Researcher",
      "User Interface Designer",
      "Video Editor",
      "Web Designer",
      "Web Developer",
      "Writer",
      "Accountant",
      "Software Engineer",
      "Graphic Designer",
      "Human Resources Manager",
      "Sales Representative",
      "Project Manager",
      "Marketing Specialist",
      "Data Analyst",
      "Customer Service Representative",
      "Financial Analyst",
      "Operations Manager",
      "IT Manager",
      "Executive Assistant",
      "Product Manager",
      "Business Development Manager",
      "Web Developer",
      "Quality Assurance Analyst",
      "Content Writer",
      "Administrative Assistant",
      "Social Media Manager",
      "Account Executive",
      "Account Manager",
      "Accounts Payable Specialist",
      "Accounts Receivable Specialist",
      "Actuary",
      "Administrative Assistant",
      "Advertising Coordinator",
      "Advertising Sales Representative",
      "Air Traffic Controller",
      "Android Developer",
      "Architect",
      "Art Therapist",
      "Assistant Manager",
      "Assistant Store Manager",
      "Assistant Teacher",
      "Associate Attorney",
      "Associate Product Manager",
      "Athletic Trainer",
      "Attorney",
      "Auditor",
      "Auto Mechanic",
      "Baker",
      "Bar Manager",
      "Bartender",
      "Benefits Administrator",
      "Benefits Specialist",
      "Billing Coordinator",
      "Biologist",
      "Bookkeeper",
      "Brand Ambassador",
      "Business Manager",
      "Carpenter",
      "Cashier",
      "Certified Nursing Assistant (CNA)",
      "Chef",
      "Chemical Engineer",
      "Chemist",
      "Chief Executive Officer (CEO)",
      "Chief Technology Officer (CTO)",
      "Civil Engineering Technician",
      "Claims Adjuster",
      "Clinical Research Coordinator",
      "Commercial Banker",
      "Community Manager",
      "Compliance Officer",
      "Computer Support Specialist",
      "Construction Worker",
      "Content Creator",
      "Copy Editor",
      "Corporate Attorney",
      "Cosmetologist",
      "Counselor",
      "Creative Director",
      "Credit Analyst",
      "Customer Service Associate",
      "Data Entry Clerk",
      "Database Developer",
      "Delivery Driver",
      "Dermatologist",
      "Design Engineer",
      "Desktop Support Technician",
      "Development Manager",
      "Digital Content Manager",
      "Digital Marketing Specialist",
      "Digital Media Specialist",
      "Digital Strategist",
      "Director of Operations",
      "Director of Product Management",
      "Director of Program Management",
      "Director of Public Relations",
      "Director of Quality Assurance",
      "Director of Recruiting",
      "Director of Research",
      "Director of Technology",
      "District Manager",
      "E-commerce Manager",
      "Economist",
      "Editor",
      "Educational Consultant",
      "Electrical Engineering Technician",
      "Electrician",
      "Elementary School Principal",
      "Emergency Medical Technician (EMT)",
      "Energy Engineer",
      "Engineer",
      "Environmental Engineer",
      "Environmental Scientist",
      "Event Coordinator",
      "Executive Director",
      "Exhibit Designer",
      "Facilities Manager",
      "Fashion Stylist",
      "Film Director",
      "Financial Advisor",
      "Financial Services Representative",
      "Firefighter",
      "Fitness Trainer",
      "Flight Attendant",
      "Floral Designer",
      "Food Scientist",
      "Foreign Language Teacher",
      "Freelance Writer",
      "Front Desk Receptionist",
      "Fund Accountant",
      "Fundraising Manager",
      "Game Developer",
      "General Counsel",
      "General Maintenance Worker",
      "Geologist",
      "GIS Analyst",
      "Global Brand Manager",
      "Grant Writer",
      "Groundskeeper",
      "Hair Stylist",
      "Hardware Engineer",
      "Health Educator",
      "Healthcare Consultant",
      "Help Desk Analyst",
      "High School Principal",
      "Home Health Aide",
      "Hotel Manager",
      "HR Generalist",
      "HVAC Technician",
      "Industrial Engineer",
      "Inside Sales Manager",
      "Instructional Designer", "Insurance Broker", "Interior Design Assistant", "Interior Design Manager", "Interpreter"
    ];
    return jobTitles[Common.GetRandomNumber(0, jobTitles.length - 1)];
  },
  generateRandomSentence: function () {
    const subjects = ['I', 'You', 'He', 'She', 'We', 'They', 'It', 'This', 'That', 'These', 'Those', 'Somebody', 'Anyone', 'Everyone', 'No one', 'Someone', 'Each', 'Either', 'Neither', 'Many', 'Few', 'Several', 'All', 'Both', 'Any', 'None', 'Most', 'Some', 'More', 'Less', 'Little', 'Much', 'Enough', 'Other', 'Another', 'Such', 'What', 'Which', 'Who', 'Whom', 'Whose', 'Where', 'When', 'Why', 'How', 'Whether', 'If', 'Although', 'Even though', 'As if', 'As though', 'Until', 'While', 'Since', 'After', 'Before', 'By the time', 'As soon as', 'If only', 'Unless', 'Provided that', 'Assuming that', 'Even if', 'In case', 'So that', 'Therefore', 'Thus', 'Consequently', 'Otherwise', 'However', 'Nevertheless', 'Nonetheless', 'Still', 'Yet', 'Rather', 'Instead', 'Otherwise', 'As a result', 'In addition', 'Furthermore', 'Moreover', 'Also', 'Besides', 'Therefore', 'Thus', 'Consequently', 'As a result', 'Hence', 'Subsequently', 'Meanwhile', 'Nonetheless', 'However', 'Although', 'Despite', 'In spite of'];
    const verbs = ['accept', 'achieve', 'act', 'add', 'admire', 'admit', 'adopt', 'advance', 'advise', 'agree', 'aim', 'allow', 'analyze', 'announce', 'answer', 'appeal', 'appear', 'applaud', 'apply', 'approach', 'approve', 'argue', 'arrange', 'arrest', 'ask', 'assert', 'assign', 'assist', 'assume', 'attack', 'attempt', 'attend', 'attract', 'avoid', 'award', 'bake', 'balance', 'ban', 'bang', 'banish', 'base', 'bat', 'be', 'beat', 'become', 'beg', 'begin', 'behave', 'believe', 'belong', 'bend', 'bet', 'bid', 'bind', 'bite', 'blame', 'blink', 'block', 'blow', 'board', 'boast', 'book', 'boost', 'borrow', 'bounce', 'bow', 'box', 'brake', 'branch', 'break', 'breathe', 'brew', 'brief', 'bring', 'broadcast', 'brush', 'build', 'burn', 'burst', 'bury', 'buy', 'calculate', 'call', 'calm', 'campaign', 'cancel', 'capture', 'care', 'carry', 'carve', 'cast', 'catch', 'cause', 'celebrate', 'challenge', 'change', 'charge', 'chart', 'chase', 'chat', 'check', 'cheer', 'choose', 'chop', 'claim', 'clap', 'clarify', 'classify', 'clean', 'clear', 'climb', 'cling', 'close', 'coach', 'collect', 'color', 'combine', 'come', 'comfort', 'command', 'comment', 'communicate', 'compare', 'compete', 'complain', 'complete', 'compose', 'compute', 'concentrate', 'conceptualize', 'conclude', 'condemn', 'conduct', 'confess', 'congratulate', 'connect', 'consent', 'conserve', 'consider', 'consist', 'consolidate', 'construct', 'consult', 'contain', 'continue', 'contract', 'control', 'convert', 'coordinate', 'copy', 'correct', 'correlate', 'cost', 'cough', 'counsel', 'count', 'cover', 'crack', 'crash', 'crawl', 'create', 'creep', 'criticize', 'cross', 'crush', 'cry', 'cure', 'curl', 'curve', 'cut', 'cycle', 'damage', 'dance', 'dare', 'deal', 'debate', 'decay', 'deceive', 'decide', 'decorate', 'define', 'delay', 'delegate', 'delete', 'deny', 'depend', 'describe', 'deserve', 'design', 'destroy', 'detail', 'detect', 'determine', 'develop', 'devise', 'diagnose', 'dictate', 'dig', 'direct', 'disagree', 'disappear', 'disapprove', 'disarm', 'discover', 'discuss', 'dislike', 'dismiss', 'display', 'dispose', 'distribute', 'dissect', 'distinguish', 'dive', 'divert', 'divide', 'do', 'document', 'download', 'drag', 'draw', 'dream', 'dress'
    ];
    const objects = ['abundant', 'anxious', 'brave', 'calm', 'charming', 'clever', 'cozy', 'daring', 'dazzling', 'delightful', 'eager', 'elegant', 'enchanted', 'energetic', 'enthusiastic', 'fabulous', 'fascinating', 'friendly', 'funny', 'gentle', 'glorious', 'grateful', 'happy', 'helpful', 'honest', 'humble', 'innocent', 'inspired', 'intelligent', 'jolly', 'joyful', 'kind', 'lovely', 'lucky', 'magnificent', 'mindful', 'neat', 'nice', 'optimistic', 'passionate', 'peaceful', 'playful', 'pleasant', 'proud', 'radiant', 'relaxed', 'romantic', 'satisfied', 'serene', 'silly', 'sincere', 'smart', 'smiling', 'splendid', 'strong', 'sunny', 'sweet', 'tender', 'thankful', 'thoughtful', 'thrilled', 'tranquil', 'upbeat', 'vibrant', 'victorious', 'warm', 'welcoming', 'witty', 'wonderful', 'youthful', 'zealous'];

    const adverbs = ['quickly', 'slowly', 'loudly', 'quietly', 'happily', 'sadly', 'angrily', 'hungrily', 'thirstily', 'nervously', 'shyly', 'proudly', 'carefully', 'casually', 'eagerly', 'excitedly', 'frequently', 'always', 'never', 'sometimes', 'rarely', 'often', 'seldom', 'together', 'apart', 'upstairs', 'downstairs', 'here', 'there', 'everywhere', 'nowhere', 'away', 'back', 'in', 'out', 'away', 'abroad', 'above', 'below', 'ahead', 'behind', 'near', 'far', 'outside', 'inside', 'left', 'right', 'up', 'down', 'east', 'west', 'north', 'south', 'high', 'low', 'hard', 'soft', 'loud', 'quiet', 'deep', 'shallow', 'brightly', 'darkly', 'lightly', 'heavily', 'freely', 'tightly', 'loosely', 'directly', 'indirectly', 'correctly', 'incorrectly', 'pleasantly', 'unpleasantly', 'beautifully', 'ugly', 'well', 'badly', 'much', 'little', 'always', 'never', 'usually', 'rarely', 'sometimes', 'occasionally', 'regularly', 'often', 'seldom', 'instantly', 'immediately', 'gradually', 'recently', 'now', 'today', 'tomorrow', 'yesterday', 'early', 'late', 'soon', 'long', 'briefly', 'briefly', 'calmly', 'wildly'];

    const subject = subjects[Math.floor(Math.random() * subjects.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];
    const object = objects[Math.floor(Math.random() * objects.length)];
    const adverb = adverbs[Math.floor(Math.random() * adverbs.length)];

    let sentence = `${subject} ${verb} ${object}`;

    if (Math.random() < 0.5) {
      sentence += ` ${adverb}`;
    }

    sentence += '.';

    return sentence;
  },
  generateRandomParagraph: function (numSentences) {
    let paragraph = '';
    for (let i = 0; i < Common.IsNumber(Common.CheckIsNullAndReplace(numSentences, 1)); i++) {
      paragraph += Common.generateRandomSentence() + ' ';
    }
    return paragraph;
  },
  TimeAgo: function (obj) {
    return moment(new Date(obj), 'YYYY-MM-DDTHH:mm:ss.sss').fromNow();
  },
  UtcToLocationTime: function (obj) {
    if (Common.CheckIsNotNull(obj)) {
      return moment(new Date(obj), 'YYYY-MM-DDTHH:mm:ss.sss').format('YYYY-MM-DD hh:mm A');
    }
  }
};
