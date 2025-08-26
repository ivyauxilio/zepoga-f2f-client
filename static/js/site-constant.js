const SiteConstant = {
  Splitter: '@@@@',
  UppeCastWords: 'f2f',
  DefaultDateFormat: 'MM/DD/YYYY',
  DefaultTimeFormat: 'HH:mm',
  IsFakeDataAllow: false
};

let notificationSystem = {
  options: {
    success: {
      position: 'topRight',
      messageColor: 'white',
      titleColor: 'white',
      backgroundColor: 'green'
    },
    failure: {
      position: 'topRight',
      messageColor: 'white',
      titleColor: 'white',
      backgroundColor: '#DC143C'
    }
  }
}


const ConstantDescription = {
  None: -1,
  Welcome_Message: 0, // 
  F2F_Meetings: 1,
  Speaker_Presentation: 2,
  Panel_Discussion: 3,
  QandA: 4, // WIHTOUT EXTEND  
  Free_Time: 5, // WIHTOUT EXTEND
  Leisure_Event_Sport: 6,
  Breakfast: 7,
  Lunch: 8,
  Tea: 9,
  Dinner: 10,
  Break: 11, // WIHTOUT EXTEND
  Closing_Message: 12,
  Opening_Ceremony: 13 // WIHTOUT EXTEND
};


const EventTabs = {
  Details: "Details",
  Budget: "Budget",
  Iteninary: "Iteninary",
  Sponsor: "Sponsor",
  Packages: "Packages"
}

const UploadPath = {
  None: 0,
  Packages: 1,
  Sponsor: 2,
  CompanyCover: 3,
  CompanyLogo: 4
}
