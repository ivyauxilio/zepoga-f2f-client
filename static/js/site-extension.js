///  linq type methods in javascript
Array.prototype.where = function (predicate) {
  return this.filter(predicate);
};

Array.prototype.select = function (projection) {
  return this.map(projection);
};

Array.prototype.orderBy = function (keySelector) {
  return this.sort((a, b) => keySelector(a) > keySelector(b) ? 1 : -1);
};

Array.prototype.groupBy = function (keySelector) {
  return this.reduce((acc, x) => {
    const key = keySelector(x);
    acc[key] = acc[key] || [];
    acc[key].push(x);
    return acc;
  }, {});
};

Array.prototype.haveData = function () {
  return this != null && this.length > 0;
};

Array.prototype.haveNoData = function () {
  return !(this.haveData());
};

String.prototype.SaveSplitAndGetValue = function (splitKey, index) {
  index = Common.isNumber(CheckIsNullAndReplace(index, '0'));
  splitKey = Common.CheckIsNullAndReplace(splitKey, ',');
  if (CheckIsNull(this)) return '';
  try {
    return this.split(splitKey)[index];
  } catch (e) {
  }
  return '';
};

String.prototype.ConvertToMinutes = function () {
  try {
    const [hours, minutes] = this.split(':');
    return `${parseInt(hours) * 60 + parseInt(minutes)}`;
  } catch (e) {
    '0';
  }
};

String.prototype.ConvertToTime = function () {
  try {
    let totalMinutes = parseInt(this);
    let hours = Math.floor(totalMinutes / 60);
    let minutes = totalMinutes % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  } catch (e) {
    return '00:00';
  }
};

String.prototype.IsBetween = function (start, end) {
  try {
    let current = Common.IsNumber(this);
    return current >= Common.IsNumber(start) && current <= Common.IsNumber(end);
  } catch (e) {
    return false;
  }
};
