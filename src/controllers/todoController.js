const todo = require('../models/todoModel');

const todoApp = async (req, res) => {
    console.log(req.body);
    try {
        const _todo = await todo.findOne({name: req.body.name})

        if (_todo) {
            return res.status(400).json({
                success: false,
                message: "Bu isimde bir todo zaten mevcut"
            });
        }
        const todoAdd = new todo(req.body)
        
        await todoAdd.save()
            .then(() => {
                return res.status(201).json(todoAdd);
            })
            .catch((err) => {
                return res.status(400).json(
                   { success: false,
                    message: "kayıt oluşturulurken hata oluştu" +err
                
            })
            })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Sunucu hatası",
            error: error.message
        });
    }
};

const todoGetAll = async (req, res) => {
    const { page } = req.query
    const limit = 2;
    const skip = Number(page -1) * limit;
    try{
        // const todoGetAll = await todo.find ({});//tüm kayıtları getir
        const todoGetAll = await todo.find({}).limit(limit).skip(skip);//sayfalama işlemi
        return res.status (200).json ({
            success: true,
            data: todoGetAll
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Sunucu hatası, kayıtlar getirilemedi",
            error: error.message
        });
    }
}

const todoUpdate = async (req, res) => {
    // Güncelleme işlemi burada yapılacak
    const { id } = req.params
    try{
        const todoUpdate = await todo.findByIdAndUpdate(id, req.body)
        if (todoUpdate) {
            return res.status(200).json({
                success: true,
                message: "Kayıt başarıyla güncellendi"
            })
        } else {
            return res.status(400).json({
                success: false,
                message: "Güncelleme başarısız"
            })
        }

    } catch(error) {
        return res.status(500).json({
            success: false,
            message: "Sunucu hatası, kayıt güncellenemedi",
            error: error.message
        })
    }
}

const todoDelete = async (req, res) => {
    // Silme işlemi burada yapılacak
    const { id } = req.params

    try{
        const todoDelete = await todo.findByIdAndDelete(id)
        if (todoDelete) {
            return res.status(200).json({
                success: true,
                message: "Kayıt başarıyla silindi"
            })
        } else {
            return res.status(400).json({
                success: false,
                message: "Silme işlemi başarısız"
            })
        }

    } catch(error) {
        return res.status(500).json({
            success: false,
            message: "Sunucu hatası, kayıt silinemedi",
            error: error.message
        })
    }

}

const todoGet = async (req, res) => {
    // Belirli bir kaydı getirme işlemi burada yapılacak
    const { id } = req.params

    const todoGet = await todo.findById(id)

    if (todoGet) {
        return res.status(200).json({
            success: true,
            data: todoGet
        })
    }
    else {
        return res.status(404).json({
            success: false,
            message: "Kayıt bulunamadı"
        })
}
}

module.exports = {
    todoApp,
    todoGetAll,
    todoUpdate,
    todoDelete,
    todoGet
};

