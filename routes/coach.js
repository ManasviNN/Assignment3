let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

//Connecting the router with the model

let Bag = require('../models/coach');

/*Create Operation*/
    /*Get Operation*/
router.get('/add', async(req, res, next) => {
    try{
        res.render('bags/add',{
            title: 'Add Bag',
        });
    }
    catch(err){
        console.log(err);
        res.render('bags/add', {
            error: 'Error on Server'
        })

    }});

    /*Post Operation*/
router.post('/add', async(req, res, next) => {
    try{
        let newBag = Bag ({
            "model":req.body.model,
            "style_number":req.body.style_number,
            "colour":req.body.colour,
            "price":req.body.price,
            "rating":req.body.rating
        });
        Bag.create(newBag).then(() => {
            res.redirect('/bags/coach')
        });
    }
    catch(err){
        console.log(err);
        res.render('bags/add', {
            error: 'Error on Server'
        })

    }
});


/*Read Operation*/
router.get('/coach', async(req, res, next) => {
    try{
        const Baglist = await Bag.find();
        res.render('bags/coach',{
            title: 'Coach Bags',
            Baglist: Baglist
        });
    }
    catch(err){
        console.log(err);
        res.render('bags/coach', {
            error: 'Error on Server'
        })

    }
})

/*Update Operation*/
router.get('/edit/:id', async(req, res, next) => {
    try{
        const id = req.params.id;
        const EditBag = await Bag.findById(id);
        res.render('bags/edit',{
            title: 'Edit Bag',
            Bag: EditBag
        });
    }
    catch(err){
        console.log(err);
        next(err);
    }
});
    /*Post Operation*/
router.post('/edit/:id', async(req, res, next) => {

    try{
        let id = req.params.id;
        let updatedBag = Bag ({
            "_id":id,
            "model":req.body.model,
            "style_number":req.body.style_number,
            "colour":req.body.colour,
            "price":req.body.price,
            "rating":req.body.rating
        });
        Bag.findByIdAndUpdate(id, updatedBag).then(()=>{
            res.redirect('/bags/coach')
        })
    }
    catch(err){
        res.render('bags/coach', {
            error: 'Error on Server'
        })
    }
});


/*Delete Operation*/
router.get('/delete/:id', async(req, res, next) => {
    try{
        let id = req.params.id;
        Bag.deleteOne({_id:id}).then(()=>{
            res.redirect('/bags/coach')
        })
        
    }
    catch(err){
        res.render('bags/coach', {
            error: 'Error on Server'
        })
    }
});


module.exports = router;