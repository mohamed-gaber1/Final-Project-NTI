const filterFields = require("./filterFields");

class ApiFeatures{
    constructor(query,queryStr){
        this.query=query;
        this.queryStr=queryStr;
        this.filterQuery={}
        this.searchQuery={}
    }

    filter(){
        const excludedFields=["sort","search","fields","page","limit","skip"]
        let queryObj={...this.queryStr};
        excludedFields.forEach(f=>delete queryObj[f])
        const queryString=JSON.stringify(queryObj).replace(/\b(gt|gte|lt|lte|ne)\b/g,match=>`$${match}`)
        queryObj=JSON.parse(queryString)
        this.filterQuery=queryObj;
        this.query=this.query.find(queryObj) 
        return this;
    }
    sort(){
        if(this.queryStr.sort){
            const sortBy=this.queryStr.sort.replaceAll(","," ")
            this.query=this.query.sort(sortBy)
        }else{
            this.query=this.query.sort('-createdAt -_id')
        }
        return this;
    }
    fields(){
        if(this.queryStr.fields){
            const fields=filterFields(this.queryStr.fields)
            this.query=this.query.select(fields)
        }else{
            this.query=this.query.select('-__v')
        }
        return this;
    }
    search(){
        if(this.queryStr.search){
            const ketword=this.queryStr.search
            const searchObj={$or:[
                    {title:{$regex : `^${ketword}` , $options : "i"}},
                    {description:{$regex : `^${ketword}` , $options : "i"}}
                ]}
            this.searchQuery=searchObj;
            this.query=this.query.find(searchObj)
        }
        return this
    }

    pagination () {
        let page = Math.max(this.queryStr.page , 1)
        let limit = Math.min(this.queryStr.limit || 10 , 100)
        let skip = (page - 1) * limit
        this.query = this.query.skip(skip).limit(limit)
        return this
    }

}



module.exports=ApiFeatures;