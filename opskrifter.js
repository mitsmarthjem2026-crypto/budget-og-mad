// Budget og Mad – faste opskrifter. Klassiske retter skrevet ud fra kendte opskrifter.
// Fotos: se kilder.txt. foto:'' betyder, at der ikke findes et ægte gratis foto af retten endnu.
var FOTO_KILDE={"fotos/retter/v3/std-aeggekage.jpg": ["Gaurav Dhwaj Khadka", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Omelette_1.jpg"], "fotos/retter/v3/std-hakkeboef.jpg": ["User:Nillerdk", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Hakkeb%C3%B8ffer_bl%C3%B8de_l%C3%B8g_sovs_kartorfler.jpg"], "fotos/retter/v3/std-oellebroed.jpg": ["RhinoMind", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:%C3%98llebr%C3%B8d.jpg"], "fotos/retter/v3/std-fiskefrikadeller.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Fiskefrikadeller_med_kartofler_og_remoulade.jpg"], "fotos/retter/v3/std-stegt-flaesk.jpg": ["Nillerdk", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Stegt_fl%C3%A6sk_med_persillesovs.jpg"], "fotos/retter/v3/std-kyllingesuppe.jpg": ["Nichijyou123", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Chicken_Noodle_Soup_US.jpg"], "fotos/retter/v3/std-tortillapizza.jpg": ["jeffreyw", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Tortilla_pizza.jpg"], "fotos/retter/v3/p-lakselasagne.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Lasagne_med_laks_og_spinat_(1).jpg"], "fotos/retter/v3/p-onepot-chorizo.jpg": ["Sunsetbeach", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Chorizo_Pasta_Bake_(25966929).jpeg"], "fotos/retter/v3/p-tagliatelle-laks.jpg": ["Cristiano Betta", "CC BY 2.0", "https://www.flickr.com/photos/45488928@N00/49765612018"], "fotos/retter/v3/p-cannelloni.jpg": ["Juan Emilio Prades Bel", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Raci%C3%B3n_de_canelones.jpg"], "fotos/retter/v3/p-udon-teriyaki.jpg": ["avlxyz", "CC BY-SA 2.0", "https://www.flickr.com/photos/10559879@N00/2370676642"], "fotos/retter/v3/p-puttanesca.jpg": ["Popo le Chien", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pasta_Puttanesca.jpg"], "fotos/retter/v3/p-avocadocreme.jpg": ["motherAWESOME", "CC BY-SA 2.0", "https://www.flickr.com/photos/43585200@N07/7252723666"], "fotos/retter/v3/p-pastasalat-karry.jpg": ["Audreys6", "CC BY 2.0", "https://www.flickr.com/photos/89836183@N02/8234600529"], "fotos/retter/v3/p-pasta-blaeksprutte.jpg": ["CharmaineZoe's Marvelous Melange from England", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Pasta_with_Calamari,_Mussels_%26_Prawns_in_a_spicy_tomato_sauce._(43496515810).jpg"], "fotos/retter/v3/p-lasagnette-kylling.jpg": ["Geoff Peters 604", "CC BY 2.0", "https://www.flickr.com/photos/54359128@N00/3374729757"], "fotos/retter/v3/p-blomkaal-bacon.jpg": ["adactio", "CC BY 2.0", "https://www.flickr.com/photos/74105777@N00/16224558125"], "fotos/retter/v3/p-groenkaal-valnoed.jpg": ["Emiliano Vittoriosi", "Unsplash-licens", "https://unsplash.com/photos/cooked-pasta-with-greens-h0tTG5eosAQ"], "fotos/retter/v3/p-spaetzle.jpg": ["4028mdk09", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:K%C3%A4sesp%C3%A4tzle_mit_Zwiebeln_und_Beilagensalat.JPG"], "fotos/retter/v3/p-lomein-okse.jpg": ["GbergT", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Beef_Lo_Mein.jpg"], "fotos/retter/v3/p-singapore.jpg": ["Suiren2022", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Singapore-style_noodles_from_Queen_House.jpg"], "fotos/retter/v3/p-artiskok-citron.jpg": ["lsbardel", "CC BY 2.0", "https://www.flickr.com/photos/10372764@N03/8648615428"], "fotos/retter/v3/p-asparges-parma.jpg": ["nvarchar", "CC BY-SA 2.0", "https://www.flickr.com/photos/104166365@N06/13673260223"], "fotos/retter/v3/p-alla-norma.jpg": ["Paoletta S.", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Pasta_alla_Norma_(2563876877).jpg"], "fotos/retter/v3/p-linsebolognese.jpg": ["veritatem", "CC BY 2.0", "https://www.flickr.com/photos/66722164@N00/31867005057"], "fotos/retter/v3/p-valnoeddesovs.jpg": ["simpleprovisions", "CC BY 2.0", "https://www.flickr.com/photos/80665970@N03/9455455592"], "fotos/retter/v3/p-ansjos-rasp.jpg": ["Girl Interrupted Eating", "CC BY 2.0", "https://www.flickr.com/photos/35468144810@N01/6240477142"], "fotos/retter/v3/p-orzo-kylling.jpg": ["Deodora333", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%D0%9E%D1%80%D0%B7%D0%BE_%D1%81%D0%BE_%D0%BF%D0%B8%D0%BB%D0%B5%D1%88%D0%BA%D0%BE.jpg"], "fotos/retter/v4/w-sursoed.jpg": ["Walter Grassroot", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:%E8%8F%A0%E8%90%9D%E5%92%95%E5%99%9C%E8%82%89.jpg"], "fotos/retter/v4/w-kungpao.jpg": ["Steven G. Johnson", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Kung-pao-shanghai.jpg"], "fotos/retter/v4/w-cashew.jpg": ["Jaysin Trevino from Evanston, IL, US", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Cashew_Chicken_(6078860960).jpg"], "fotos/retter/v4/w-broccolibeef.jpg": ["Joy", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Beef_and_broccoli_stir_fry.jpg"], "fotos/retter/v4/w-tofu.jpg": ["avlxyz", "CC BY-SA 2.0", "https://www.flickr.com/photos/10559879@N00/3042619435"], "fotos/retter/v4/w-nasigoreng.jpg": ["Supardisahabu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Nasi_Goreng_Kampung.jpg"], "fotos/retter/v4/w-krapao.jpg": ["Asturio Cantabrio", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Siam_Garden_Phat_kaphrao_ac.jpg"], "fotos/retter/v4/w-mapo.jpg": ["pelican from Tokyo, Japan", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Mapo_Tofu_(8840681150).jpg"], "fotos/retter/v4/w-kaal.jpg": ["Kouji Tsuru", "Unsplash-licens", "https://unsplash.com/photos/stir-fried-pork-and-cabbage-dinner-XwaGtLn3cx4"], "fotos/retter/v4/w-ingefaer.jpg": ["stu_spivack", "CC BY-SA 2.0", "https://www.flickr.com/photos/35034346243@N01/14701393404"], "fotos/retter/v4/w-rejer.jpg": ["TOMW maowu LOU ShaSha", "CC0", "https://commons.wikimedia.org/wiki/File:HK_SWH_%E8%A5%BF%E7%81%A3%E6%B2%B3_Sai_Wan_Ho_SKW_%E7%AD%B2%E7%AE%95%E7%81%A3%E9%81%93_33_Shau_Kei_Wan_Road_shop_%E9%BA%97%E7%81%A3%E5%A4%A7%E5%BB%88_Lai_Wan_Building_%E6%B5%B7%E5%AF%B6%E6%BC%81%E6%B8%AF_Ocean_Treasure_Seafood_Restaurant_diner_food_%E8%A5%BF%E8%98%AD%E8%8A%B1%E5%A4%A7%E8%9D%A6%E4%BB%81_Stir-fry_broccoli_with_peeled_shrimp_March_2026_N13P_03.jpg"], "fotos/retter/v4/w-aegnudler.jpg": ["Bimo Agmi", "Unsplash-licens", "https://unsplash.com/photos/noodles-topped-with-fried-egg-and-green-vegetables-1Sn8ONatKFw"], "fotos/retter/v4/w-teriyaki.jpg": ["Wide Awake!", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Teriyaki_Chicken_Rice_Bowl_from_Botejyu_(2024-12-21).jpg"], "fotos/retter/v4/s-minestrone.jpg": ["Katrin Morenz from Aachen, Deutschland", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Minestrone_soup.jpg"], "fotos/retter/v4/s-gulerodssuppe.jpg": ["Tiia Monto", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Carrot_ginger_soup.jpg"], "fotos/retter/v4/s-blomkaalssuppe.jpg": ["TMagen", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Cauliflower_Soup.jpg"], "fotos/retter/v4/s-chana.jpg": ["Billjones94", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Simple_chana_masala.jpg"], "fotos/retter/v4/s-tabbouleh.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Tabbouleh.jpg"], "fotos/retter/v4/s-hummus.jpg": ["Jennifer from Vancouver, Canada", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Vegetables_and_Hummus_(7271118362).jpg"], "fotos/retter/v4/s-ratatouille.jpg": ["Arnaud 25", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ratatouille_001.jpg"], "fotos/retter/v4/s-overnight.jpg": ["Nervy8924", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Protein_overnight_oats.jpg"], "fotos/retter/v4/s-torsk.jpg": ["Valdavia", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Cuisine_of_Spain-Bacalo_al_horno_001.JPG"], "fotos/retter/v4/s-linsesalat.jpg": ["Benoît Prieur", "CC0", "https://commons.wikimedia.org/wiki/File:Salade_de_lentilles,_potimarron_r%C3%B4ti_et_Feta.jpg"], "fotos/retter/v4/s-byggotto.jpg": ["daryl_mitchell from Saskatoon, Saskatchewan, Canada", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Barley_Risotto_(2829981132).jpg"], "fotos/retter/v4/s-hvidkaalssalat.jpg": ["se kildesiden", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Bowl%27o%27Coleslaw_modified.jpg"], "fotos/retter/v4/sm-jordbaer.jpg": ["Dicemanic", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Strawberry_and_banana_milkshake,_May_2005.jpg"], "fotos/retter/v4/sm-blaabaer.jpg": ["gogatsby", "CC BY-SA 2.0", "https://www.flickr.com/photos/57298209@N07/5462714217"], "fotos/retter/v4/sm-groen.jpg": ["Annapowell", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Green_Smoothie.jpg"], "fotos/retter/v4/sm-mangolassi.jpg": ["Nithyasrm", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tasty_Mango_lassi_picture.JPG"], "fotos/retter/v4/sm-hindbaer.jpg": ["Lori L. Stalteri from North of Boston, US", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Mint_leaf_garnish_for_glass_of_raspberry_smoothie_(9351971660).jpg"], "fotos/retter/v4/sm-peanut.jpg": ["Pseph", "CC BY 2.0", "https://www.flickr.com/photos/15429340@N00/14527954222"], "fotos/retter/v4/sm-kakao.jpg": ["Alexandra E Rust", "CC BY 2.0", "https://www.flickr.com/photos/69670601@N05/9771001476"], "fotos/retter/v4/sm-tropisk.jpg": ["Julia Zyablova", "Unsplash-licens", "https://unsplash.com/photos/a-glass-filled-with-a-smoothie-next-to-a-mango-KlVIYmGVRQ8"], "fotos/retter/v4/sm-kiwi.jpg": ["rawpixel.com", "CC0", "https://commons.wikimedia.org/wiki/File:Kiwi_Smoothie.jpg"], "fotos/retter/v4/sm-skovbaer.jpg": ["A Rosie Sweet Home", "CC BY 2.0", "https://www.flickr.com/photos/75628061@N03/7501077316"], "fotos/retter/v4/sm-gulerod.jpg": ["Explorer Bob", "CC BY-SA 2.0", "https://www.flickr.com/photos/151606496@N05/33354452782"], "fotos/retter/v4/b-amerikanske.jpg": ["Mae Mu", "CC0", "https://commons.wikimedia.org/wiki/File:Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg"], "fotos/retter/v4/b-banan.jpg": ["Key West Wedding Photography", "CC BY 2.0", "https://www.flickr.com/photos/58003213@N00/16149817938"], "fotos/retter/v4/b-vafler.jpg": ["Parkerman &amp; Christie from San Diego, USA", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Waffles_with_Strawberries.jpg"], "fotos/retter/v4/b-boller.jpg": ["jeffreyw", "CC BY 2.0", "https://www.flickr.com/photos/7927684@N03/8214213532"], "fotos/retter/v4/b-bananbroed.jpg": ["Shisma", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Banana_bread_slices.jpg"], "fotos/retter/v4/b-kanelsnegle.jpg": ["Helen.Yang", "CC BY 2.0", "https://www.flickr.com/photos/61310814@N05/9695647001"], "fotos/retter/v4/b-muffins.jpg": ["SKopp", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Blueberry_muffins,_whole_and_partial.jpg"], "fotos/retter/v4/b-brownies.jpg": ["Missvain", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Dolly_Pardon%27s_Fabulously_Fudgy_Brownies_-_October_2023_-_Sarah_Stierch.jpg"], "fotos/retter/v4/b-havregrynskugler.jpg": ["No machine-readable author provided. Stefan w~commonswiki as", "CC BY 2.5", "https://commons.wikimedia.org/wiki/File:Chokladbollar.jpg"], "fotos/retter/v4/b-gulerodskage.jpg": ["scalleja", "CC BY-SA 2.0", "https://www.flickr.com/photos/24899877@N00/837112288"], "fotos/retter/v4/b-pizzasnegle.jpg": ["Mihaela Moscovciuc", "Unsplash-licens", "https://unsplash.com/photos/brown-bread-on-white-ceramic-plate-hipm7nFgu2o"], "fotos/retter/v4/b-scones.jpg": ["Benson Kua from Toronto, Canada", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Lemon_Scones_(6849625315).jpg"], "fotos/retter/v4/b-cookies.jpg": ["Mshuang2", "CC0", "https://commons.wikimedia.org/wiki/File:Chocolate_chip_cookies_on_cutting_board.jpg"], "fotos/retter/v4/b-klatkager.jpg": ["Andreas Ivarsson", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Kladdkaka-med-vispgradde.jpg"], "fotos/retter/v4/u-butterchicken.jpg": ["stu_spivack", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Chicken_makhani.jpg"], "fotos/retter/v4/u-smash.jpg": ["Daderot", "CC0", "https://commons.wikimedia.org/wiki/File:Smash_burger_-_Cambridge,_MA.jpg"], "fotos/retter/v4/u-nuggets.jpg": ["Horacio Cambeiro", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Papas_fritas_caseras_y_nuggets_de_pollo_en_platos_con_papel_madera.jpg"], "fotos/retter/v4/u-nachos.jpg": ["Missvain", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Nachos_at_Maya_Restaurant_-_2021-10-03_-_Sarah_Stierch.jpg"], "fotos/retter/v4/u-burrito.jpg": ["Missvain", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Burrito_Bowl_-_La_Casa_Restaurant_-_Sarah_Stierch_-_2021-09-29.jpg"], "fotos/retter/v4/u-poke.jpg": ["Andy Li", "CC0", "https://commons.wikimedia.org/wiki/File:Salmon_%26_Tuna_Poke_Bowl_(M)_with_Spicy_Mayo_sauce_-_Kitokito_2025-04-25.jpg"], "fotos/retter/v4/u-hotdog.jpg": ["Kate C Hopkins", "CC BY 2.0", "https://www.flickr.com/photos/54151899@N00/5425579784"], "fotos/retter/v4/u-kebab.jpg": ["Leanna Myers", "Unsplash-licens", "https://unsplash.com/photos/a-plate-of-food-t97ZUtiJ6hc"], "fotos/retter/v4/u-pariser.jpg": ["Michael Brewer", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Croque_monsieur.jpg"], "fotos/retter/v4/u-fajitas.jpg": ["Missvain", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Chicken_fajitas_-_La_Hacienda_-_Sarah_Stierch.jpg"], "fotos/retter/v4/u-sodkartofler.jpg": ["Thriving Vegetarian", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Baked_Sweet_Potato_Fries_With_Rosemary_and_Parmesan_-_8420845814.jpg"], "fotos/retter/v4/f-roraeg.jpg": ["avlxyz", "CC BY-SA 2.0", "https://www.flickr.com/photos/10559879@N00/2409085893"], "fotos/retter/v4/f-bananpandekager.jpg": ["chris.wojtewicz", "CC BY-SA 2.0", "https://www.flickr.com/photos/67661066@N03/11154400674"], "fotos/retter/v4/f-smoerpasta.jpg": ["Bruna Branco", "Unsplash-licens", "https://unsplash.com/photos/pasta-on-plate-with-fork-t8hTmte4O_g"], "fotos/retter/v4/f-tomatpasta.jpg": ["Rooey202", "CC BY 2.0", "https://www.flickr.com/photos/50284194@N00/5955308629"], "fotos/retter/v4/f-kartoffelmos.jpg": ["wlayton", "CC BY-SA 2.0", "https://www.flickr.com/photos/34917178@N08/4552198422"], "fotos/retter/v4/f-ovnkartofler.jpg": ["Stacy Spensley", "CC BY 2.0", "https://www.flickr.com/photos/21001756@N06/3464841961"], "fotos/retter/v4/f-aegris.jpg": ["Christopher Alvarenga", "Unsplash-licens", "https://unsplash.com/photos/fried-rice-with-peas-and-carrots-rQX9eVpSFz8"], "fotos/retter/v4/f-ostetoast.jpg": ["PersonalCreations.com", "CC BY 2.0", "https://www.flickr.com/photos/127294011@N07/16038437228"], "fotos/retter/v4/f-osteomelet.jpg": ["Kent Wang", "CC BY-SA 2.0", "https://www.flickr.com/photos/27454212@N00/3227896436"], "fotos/retter/v4/f-tomatsuppe.jpg": ["jeffreyw", "CC BY 2.0", "https://www.flickr.com/photos/7927684@N03/5857257367"], "fotos/retter/v4/f-bagtaeble.jpg": ["Murat Ts.", "Unsplash-licens", "https://unsplash.com/photos/baked-apples-in-air-fryer-uO418iKeIe8"], "fotos/retter/v4/f-aegrugbroed.jpg": ["cyclonebill from Copenhagen, Denmark", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:%C3%86ggemadder_(4907661843).jpg"], "fotos/retter/v4/so-brun.jpg": ["(fotograf: se kildesiden)", "Public domain", "https://commons.wikimedia.org/wiki/File:Gravy.JPG"], "fotos/retter/v4/so-hvid.jpg": ["Jacek Halicki", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:2021_Sos_beszamelowy.jpg"], "fotos/retter/v4/so-persille.jpg": ["Kolforn", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:-2021-06-24_Parsley_sauce,_Trimingham,_Norfolk.JPG"], "fotos/retter/v4/so-bearnaise.jpg": ["Sacha47", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sauce_Bearnaise_2.jpg"], "fotos/retter/v4/so-champignon.jpg": ["Naotake Murayama from San Francisco, CA, USA", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Filet_mignon_with_mushroom-cream_sauce.jpg"], "fotos/retter/v4/so-peber.jpg": ["Tim Pierce from Berlin, MA, USA", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Steak_au_poivre.jpg"], "fotos/retter/v4/so-karry.jpg": ["Andy Li", "CC0", "https://commons.wikimedia.org/wiki/File:Battered_Sausages_%26_Chips_(regular_size)_with_Curry_Sauce_-_No_Catch_2024-08-21.jpg"], "fotos/retter/v4/so-tomat.jpg": ["Uthman salma", "CC0", "https://commons.wikimedia.org/wiki/File:Cooking_Tomato_Sauce_in_a_pot.jpg"], "fotos/retter/v4/d-farsbroed.jpg": ["Renee Comet (photographer)", "Public domain", "https://commons.wikimedia.org/wiki/File:MeatloafWithSauce.jpg"], "fotos/retter/v4/d-medister.jpg": ["Nillerdk", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Medisterp%C3%B8lse_med_tilbeh%C3%B8r.jpg"], "fotos/retter/v4/d-labskovs.jpg": ["Valereee", "CC0", "https://commons.wikimedia.org/wiki/File:Lobscouse,_Lobby,_Scouse.jpg"], "fotos/retter/v4/d-aebleflaesk.jpg": ["Nillerdk (talk)", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%C3%86blefl%C3%A6sk_2.jpg"], "fotos/retter/v4/d-groenlangkaal.jpg": ["DYVER", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Traditionelles_Gr%C3%BCnkohl_Essen_am_Sonntag.jpg"], "fotos/retter/v4/d-hvidkaal.jpg": ["Nillerdk", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Frikadeller_og_stuvet_hvidk%C3%A5l.jpg"], "fotos/retter/v4/d-frikasse.jpg": ["Chicken_fricassee-01.jpg: Like_the_Grand_Canyon derivative w", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Chicken_fricassee-01-3.jpg"], "fotos/retter/v4/d-fiskefilet.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Fiskefilet_med_pommes_frites_og_remoulade.jpg"], "fotos/retter/v4/d-stjerneskud.jpg": ["Nillerdk", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Sm%C3%B8rrebr%C3%B8d_4.jpg"], "fotos/retter/v4/d-koldskaal.jpg": ["Nillerdk", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Koldsk%C3%A5l_2.jpg"], "fotos/retter/v4/d-roedgroed.jpg": ["Rote_Grütze_mit_Sahne.jpg: Like_the_Grand_Canyon from Bochum", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Rote_Gr%C3%BCtze_mit_Sahne-3.jpg"], "fotos/retter/v4/d-aeblekage.jpg": ["Quasipodo", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Apple_cake.JPG"], "fotos/retter/v4/d-gullasch.jpg": ["Hu Totya", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Hungarian_goulash_soup.jpg"], "fotos/retter/v4/d-kartoffelsuppe.jpg": ["Matěj Baťha", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Brambora%C4%8Dka_022.jpg"], "fotos/retter/v4/d-hoensesalat.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Sm%C3%B8rrebr%C3%B8d_med_h%C3%B8nsesalat.jpg"], "fotos/retter/v4/d-aeggesalat.jpg": ["Mushki Brichta", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Egg_salad_01.jpg"], "fotos/retter/v4/d-makrelmad.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Rugbr%C3%B8d_med_makrel_i_tomat.jpg"], "fotos/retter/v4/d-kartoffelmad.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Kartoffelmad.jpg"], "fotos/retter/v4/d-fyldtpeber.jpg": ["Tess Mattew", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:2025.09.02_Stuffed_Peppers_Paprika_in_Belarus_by_Dina_Panayotis.jpg"], "fotos/retter/v4/d-koteletmos.jpg": ["Gatorfan252525", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:A_plate_including_a_roasted_pork_chop,_smashed_potatoes_and_acorn_squash_from_J._Alexander%27s_in_Boca_Raton,_Florida.jpg"], "fotos/retter/v4/d-toastaeg.jpg": ["Weetjesman", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Uitsmijter_ham_kaas.jpg"], "fotos/retter/v4/w-ingefaersvin.jpg": ["Ruth Hartnup from Vancouver, Canada", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Stir-fried_ginger_pork_(8486598866).jpg"], "fotos/retter/v4/w-groentris.jpg": ["Gaurav Dhwaj Khadka", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Vegetable_Fried_Rice.jpg"], "fotos/retter/v4/w-peanutkylling.jpg": ["Zheng Zhou", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Stir-Fried_Diced_Chicken_with_Peanut.jpg"], "fotos/retter/v4/w-rejeris.jpg": ["Ralff Nestor Nacor", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg"], "fotos/retter/v4/w-mongolsk.jpg": ["Memoryboylove", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Mongolian_beef.jpg"], "fotos/retter/v4/w-sesam.jpg": ["Paul Keller", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Sesame_chicken_wth_broccoli.jpg"], "fotos/retter/v4/w-loegokse.jpg": ["NeoBatfreak", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ginger_and_Onion_Beef_%E8%96%91%E8%94%A5%E7%89%9B%E8%82%89_(Golden_Dynasty_Chinese_Restaurant).jpg"], "fotos/retter/v4/w-padseew.jpg": ["Vee Satayamas", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pad_See_Ew_-_Bangkok.jpg"], "fotos/retter/v4/w-yakisoba.jpg": ["Kykk wiki", "CC0", "https://commons.wikimedia.org/wiki/File:Yakisoba_Houhi.jpg"], "fotos/retter/v4/w-orange.jpg": ["jeffreyw", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Orange_chicken_with_fried_rice_(6248047264).jpg"], "fotos/retter/v4/w-boenner.jpg": ["Andy Li", "CC0", "https://commons.wikimedia.org/wiki/File:Sichuan-style-dried_fried_Green_Beans_with_Minced_Pork_-_Aberdeen_Seafood,_Brighton_2026-07-19.jpg"], "fotos/retter/v4/w-ananas.jpg": ["Alpha from Melbourne, Australia", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Christina%27s_Thai-style_Pineapple_Fried_Rice_(816520906).jpg"], "fotos/retter/v7/k-and-i-roed-karry.jpg": ["Ceeseven", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Red_Curry_Duck_Rice.jpg"], "fotos/retter/v7/k-asiatisk-salat-med-foraarsloeg.jpg": ["stu_spivack", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Ginger_dressing_on_salad.jpg"], "fotos/retter/v7/k-ayam-percik.jpg": ["Syafls", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:AyamPercikKelantan.jpg"], "fotos/retter/v7/k-baconrisotto.jpg": ["Luca Nebuloni from Milan, Italy", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Risotto_with_gorgonzola,_beer_and_bacon_(14365353834).jpg"], "fotos/retter/v7/k-cevapcici.jpg": ["Takeaway", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:%C4%86evap%C4%8Di%C4%87i_Neugilching.jpg"], "fotos/retter/v7/k-citronfromage.jpg": ["cyclonebill from Copenhagen, Denmark", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Citronfromage_med_marengs_og_parfait_af_hvid_chokolade_(5526706604).jpg"], "fotos/retter/v7/k-droemmekage.jpg": ["Spiderwinebottle", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Vegan_dr%C3%B8mmekage.jpg"], "fotos/retter/v7/k-enchiladas-pulled-pork.jpg": ["StoppedTime", "CC0", "https://commons.wikimedia.org/wiki/File:Enchiladas_at_Ay_Chihuahha_Mexican_Food_on_Commercial_Drive,_Vancouver,_BC.jpg"], "fotos/retter/v7/k-general-tso-s-kylling.jpg": ["Evan Joshua Swigart (TheCulinaryGeek) from Chicago, Illinois", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_preppybyday_4665999863--General_Tso%27s_Chicken.jpg"], "fotos/retter/v7/k-grillet-kyllingebryst.jpg": ["Sharon Chen from Austin, United States", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Grilled_Chicken_Breasts_(28905381261).jpg"], "fotos/retter/v7/k-gulashsuppe.jpg": ["Silar", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:02021_1020_(2)_Goulash_soup_of_Poland.jpg"], "fotos/retter/v7/k-kikaertepandekage.jpg": ["Samuele Silva", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:La_Farinata_di_ceci.jpg"], "fotos/retter/v7/k-kokosris.jpg": ["Andy Li", "CC0", "https://commons.wikimedia.org/wiki/File:Coconut_Rice_-_Easythaiger_2026-04-21.jpg"], "fotos/retter/v7/k-kylling-med-pesto-og-parmaskinke.jpg": ["Sebastian Mary from Singapore (:", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Chicken_wrapped_in_prosciutto._(335163752).jpg"], "fotos/retter/v7/k-kylling-i-karry-med-kokosmaelk.jpg": ["Katrin Gilger", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Asian_Chicken_Curry_(4652719000).jpg"], "fotos/retter/v7/k-lammegryde.jpg": ["Daderot", "CC0", "https://commons.wikimedia.org/wiki/File:Lamb_stew_-_Massachusetts.jpg"], "fotos/retter/v7/k-lasagne-fra-bunden.jpg": ["jules / stonesoup", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Lasagne_-_stonesoup.jpg"], "fotos/retter/v7/k-lynstegt-oksekoed-med-hvidloeg-og-peberf.jpg": ["jeffreyw", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Beef_and_Pea_Pod_Stir_Fry_(4423896316).jpg"], "fotos/retter/v7/k-mexicansk-bolognese.jpg": ["Kyu3", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Spaghetti_with_Meat_Sauce_in_Plastic_Container.jpg"], "fotos/retter/v7/k-mongolian-beef-med-foraarsloeg.jpg": ["Ser Amantio di Nicolao", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Mongolian_beef_from_Hunan_Cafe,_Burke,_Virginia.jpg"], "fotos/retter/v7/k-mormors-sild.jpg": ["Flickr user: cyclone bill http://cyclonebill.blogspot.com/", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Sild.jpg"], "fotos/retter/v7/k-oksekoed-i-strimler-med-roed-karry-og-ko.jpg": ["Ceeseven", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Red_Curry_Beef_Brisket_in_Hong_Kong_Cha_Chaan_Teng.JPG"], "fotos/retter/v7/k-oksekoed-i-oesterssauce-med-champignon-o.jpg": ["JIP", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:China_Wall_with_beef.jpg"], "fotos/retter/v7/k-oksekoed-med-sesamfroe.jpg": ["jeffreyw", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Sesame_beef_with_peppers_and_asparagus_(4980024479).jpg"], "fotos/retter/v7/k-ovnbagt-pastaret-med-hakket-oksekoed.jpg": ["Lili from NY, United States", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Baked_Ziti_(cropped).jpg"], "fotos/retter/v7/k-pasta-med-gorgonzola-og-bacon.jpg": ["Geoff Peters from Vancouver, BC, Canada", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Gorgonzola_penne_from_Zachary%27s_(3086747780).jpg"], "fotos/retter/v7/k-pasta-med-oksekoed-i-strimler-i-floedeso.jpg": ["jgodsey", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Beef_Stroganoff_on_Pasta.jpg"], "fotos/retter/v7/k-pasta-med-chorizo.jpg": ["dailyfood", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Pennoni_with_aubergine_and_chorizo.jpg"], "fotos/retter/v7/k-pasta-med-salsiccia.jpg": ["se kildesiden", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Salsiccia_pasta16.jpg"], "fotos/retter/v7/k-pizza-napoli.jpg": ["Punch Pizza", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Punch_Neapolitan_Pizza_Margherita.jpg"], "fotos/retter/v7/k-risotto-med-svampe-og-parmesan.jpg": ["spurekar", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Mushroom_and_Leek_Risotto_(49535206656).jpg"], "fotos/retter/v7/k-roastbeef.jpg": ["Acabashi", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Roast_topside_of_beef.jpg"], "fotos/retter/v7/k-rosmarinkartofler.jpg": ["Infrogmation", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rosemary_Potatoes_and_glass_of_wine_-_27_Oct_2026.jpg"], "fotos/retter/v7/k-salat-med-rejer-og-avocado.jpg": ["Paul Lowry", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Shrimp_and_Avocado_Salad.jpg"], "fotos/retter/v7/k-shepherd-s-pie.jpg": ["Andy Li", "CC0", "https://commons.wikimedia.org/wiki/File:Shepherds_pie_-_The_Kew_Greenhouse_Cafe_2025-05-14.jpg"], "fotos/retter/v7/k-kyllinge-og-majssuppe.jpg": ["artistmac", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Men_Can_Cook-_Chicken_Corn_Chowder_-_11879586156.jpg"], "fotos/retter/v7/k-speltbroed.jpg": ["Kritzolina", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Brown_bread_made_with_dinkel_wheat_and_millet_02.jpg"], "fotos/retter/v7/k-spicy-rejer-i-hot-tomatsovs.jpg": ["FranHogan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Shrimp_pasta.jpg"], "fotos/retter/v7/k-teriyakikylling-i-wok.jpg": ["TechnoKittyCat", "CC0", "https://commons.wikimedia.org/wiki/File:Donburi_Rice_bowl_of_Chicken_Teriyaki_with_Tomato.jpg"], "fotos/retter/v7/k-tomatsalsa.jpg": ["German matus", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Salsa_mexicana_en_molcajete.jpg"], "fotos/retter/v7/k-vandmelonsalat-med-feta-og-oliven.jpg": ["Shoshanah", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Watermelon_%26_Feta_Salad.jpg"], "fotos/retter/v7/k-wraps-med-spicy-kylling.jpg": ["Sannidhishetty", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Spicy_Chicken_Shawarma_Roll.jpg"], "fotos/retter/v7/k-aeblemuffins-med-abrikoser.jpg": ["Korona Lacasse", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Apple_Zucchini_Muffins_(12367641814).jpg"], "fotos/retter/v7/k-andesteg.jpg": ["No machine-readable author provided. Phr~commonswiki assumed", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Duck-roasted.jpg"], "fotos/retter/v7/k-barbecuesovs.jpg": ["Number55", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Barbecue_sauce.JPG"], "fotos/retter/v7/k-bechamelsauce.jpg": ["Saintfevrier", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:B%C3%A9chamel_in_saucepan.jpg"], "fotos/retter/v7/k-brunede-kartofler.jpg": ["Jóhann Heiðar Árnason", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Caramelized_potatoes_2.JPG"], "fotos/retter/v7/k-coq-au-vin.jpg": ["stevendepolo", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Coq_au_vin_rouge.jpg"], "fotos/retter/v7/k-creme-brulee.jpg": ["Californiacondor", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Cr%C3%A8me_br%C3%BBl%C3%A9e.jpg"], "fotos/retter/v7/k-culotte.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Culottesteg_med_kartofler.jpg"], "fotos/retter/v7/k-fredsfisk-vegetarisk.jpg": ["Interstates", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Fredsfisk1.jpg"], "fotos/retter/v7/k-spansk-kartoffeltortilla.jpg": ["Tamorlan", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Tortilla-Asturiana.JPG"], "fotos/retter/v7/k-kibinai.jpg": ["Zorro2212", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Kibinai.jpg"], "fotos/retter/v7/k-kylling-teriyaki.jpg": ["Flickr.com user \"Blue Lotus\"", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Chicken_teriyaki.jpg"], "fotos/retter/v7/k-mac-and-cheese-med-bacon.jpg": ["Michael Rivera", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Dave_%26_Buster%27s_Marietta_mac_and_cheese.JPG"], "fotos/retter/v7/k-pulled-pork.jpg": ["Thogru", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Pulled_pork_while_pulling.JPG"], "fotos/retter/v7/k-risotto-klassisk.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Risotto_med_citron_og_gr%C3%B8nne_b%C3%B8nner.jpg"], "fotos/retter/v7/k-rugbroed.jpg": ["No machine-readable author provided. Sten assumed (based on", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Rugbr%C3%B8d.JPG"], "fotos/retter/v7/k-roedbedeboeffer.jpg": ["CookipediaChef", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Griddle_pan.jpg"], "fotos/retter/v7/k-roedkaal.jpg": ["Ewkaa", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Modro_kapusta.jpg"], "fotos/retter/v7/k-surkaal-med-poelser-sauerkraut.jpg": ["Sten Porse", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Choucroute-garni.JPG"], "fotos/retter/v7/k-joedekager.jpg": ["Sindum", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:J%C3%B8dekage.jpg"], "fotos/retter/v7/k-chili-con-carne-klassisk.jpg": ["Carstor", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Bowl_of_chili.jpg"], "fotos/retter/v9/std-biksemad.jpg": ["Skivsamlare", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Pyttipanna.JPG"], "fotos/retter/v9/std-wok.jpg": ["Merelymel13", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Chicken_yakisoba_from_up_by_Merelymel13.jpg"], "fotos/retter/v9/std-falafel-pita.jpg": ["Israel_photo_gallery", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Falafel_in_a_pita.jpg"], "fotos/retter/v9/w-ingefaer.jpg": ["Peachyeung316", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Salted_Chicken_rice_with_sand_ginger_sauce_from_Tsui_King_Lau_Kowloon.jpg"], "fotos/retter/v9/s-byggotto.jpg": ["ＫｏＺ", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Orzo_and_mushroom_risotto_with_Gras_Foie_2.jpg"], "fotos/retter/v9/sm-skovbaer.jpg": ["Personal Creations", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Kid_friendly_green_smoothie_in_a_personalized_glass_with_spinach,_Greek_yogurt,_frozen_blueberries,_blackberries_and_strawberries_and_berries,_banana_in_a_glass_bowl_on_a_wood_table_(16225943125).jpg"], "fotos/retter/v9/b-banan.jpg": ["Brandon Martin-Anderson", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Banana_on_pancake.jpg"], "fotos/retter/v9/b-kanelsnegle.jpg": ["Pannet", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Homemade_Cinnamon_rolls_06.jpg"], "fotos/retter/v9/u-smash.jpg": ["sarahstierch", "CC0", "https://www.flickr.com/photos/7633518@N08/53959091672"], "fotos/retter/v9/u-nuggets.jpg": ["K1234567890y", "CC0", "https://commons.wikimedia.org/wiki/File:Some_chicken_nuggets.jpg"], "fotos/retter/v9/f-bananpandekager.jpg": ["sunny mama", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Banana_egg_pancakes_(17024234376).jpg"], "fotos/retter/v9/f-kartoffelmos.jpg": ["Famartin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:2019-11-28_14_29_27_A_bowl_of_mashed_potatoes_laid_out_for_Thanksgiving_Dinner_in_the_Parkway_Village_section_of_Ewing_Township,_Mercer_County,_New_Jersey.jpg"], "fotos/retter/v9/so-tomat.jpg": ["Dennis Klein klein2", "CC0", "https://commons.wikimedia.org/wiki/File:Fresh_Tomato_Sauce_(Unsplash).jpg"], "fotos/retter/v9/d-hvidkaal.jpg": ["Silar", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:020230716_Frikadelle_mit_Gem%C3%BCse_und_Kartoffeln.jpg"], "fotos/retter/v9/w-groentris.jpg": ["Gary Dee", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fried_Rice_1_(Eggs_%26_Vegetables).jpg"], "fotos/retter/v9/w-boenner.jpg": ["Ceeseven", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Green_Beans_with_Minced_Pork.jpg"], "fotos/retter/v9/k-rosmarinkartofler.jpg": ["Rooey202", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Roasted_Potato_Wedges_with_Shallots_and_Rosemary_(5706897999).jpg"], "fotos/retter/v9/k-speltbroed.jpg": ["Katrin Gilger", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Dinkelbrot_(4212924064).jpg"], "fotos/retter/v9/k-brunede-kartofler.jpg": ["Comrade King (Jens Rost)", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Brunede_kartofler,_2011.jpg"], "fotos/retter/v9/p-tagliatelle-laks.jpg": ["Björn Láczay", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Tagliatelle_mit_Lachs,_2005.jpg"], "fotos/retter/v9/s55-kaalfars.jpg": ["Kotivalo", "CC0", "https://commons.wikimedia.org/wiki/File:Cabbage_casserole_or_kaalilaatikko.jpg"], "fotos/retter/v9/std-stegt-flaesk.jpg": ["Nillerdk", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Stegt_fl%C3%A6sk_med_persillesovs_2.jpg"], "fotos/retter/v9/d-koteletmos.jpg": ["Deodora333", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B2%D0%B8%D0%BD%D1%81%D0%BA%D0%B0_%D0%BA%D1%80%D0%B5%D0%BC%D0%B5%D0%BD%D0%B0%D0%B4%D0%BB%D0%B0.jpg"], "fotos/retter/v9/std-frikadeller.jpg": ["Jacek Halicki", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:2023_Kotlety_mielone.jpg"], "fotos/retter/v9/d-krebinet.jpg": ["Interstates", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Karbonader_af_soy4you_med_kartoffelsalat.jpg"], "fotos/retter/v9/d-boeflindstroem.jpg": ["Auctor quaerendae", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:020260826_Beef_%C3%A0_la_Lindstr%C3%B6m_with_steak_fries_and_beetroot.jpg"], "fotos/retter/v9/d-wienerschnitzel.jpg": ["Lauren Stephan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Authentic_wiener_schnitzel_with_potatoes_and_peas.jpg"], "fotos/retter/v9/d-roedspaette.jpg": ["Benreis", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Scholle_Salzkartoffeln_Kellerhaus_Wei%C3%9Fenstadt.JPG"], "fotos/retter/v9/d-hoensekoedsuppe.jpg": ["cyclonebill from Copenhagen, Denmark", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:H%C3%B8nsek%C3%B8dssuppe_(8457217421).jpg"], "fotos/retter/v9/d-flaeskesteg.jpg": ["Jens Rost (Comrade King)", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Roast_pork,_potatoes,_red_cabbage,_2011_(01).jpg"], "fotos/retter/v9/d-kartoffelsalat.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Frikadeller_og_kartoffelsalat.jpg"], "fotos/retter/v9/d-risalamande.jpg": ["Lorie Shaull", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Risalamande,_a_Danish_Christmas_dessert.jpg"], "fotos/retter/v9/d-aebleskiver.jpg": ["edenpictures", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Aebelskivers_in_New_Orleans.jpg"], "fotos/retter/v9/d-leverpostej.jpg": ["User KennethJ on en.wikipedia", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Liver_pate_on_bread.jpg"], "fotos/retter/v9/d-rejemad.jpg": ["cyclonebill from Copenhagen, Denmark", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Rejemad_(8082046783).jpg"], "fotos/retter/v9/d-gullaschmos.jpg": ["Aw58", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Gulasz_wieprzowy_z_ziemniakami_i_kiszonymi_og%C3%B3rkami_-_29.03.2026.jpg"], "fotos/retter/v9/d-oksesteg.jpg": ["Daderot", "CC0", "https://commons.wikimedia.org/wiki/File:Roast_beef_with_gravy,_mashed_potato,_and_vegetables_-_Massachusetts.jpg"], "fotos/retter/v9/d-kylling.jpg": ["Silar", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:02023_0153_Roasted_Chicken,_Cucumber_Salad_and_Potatoes.jpg"], "fotos/retter/v9/d-torsksennep.jpg": ["Benreis", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kuhler_Pannfisch.jpg"], "fotos/retter/v9/d-stegtesild.jpg": ["Rickard Törnblad", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fried_herring_with_mashed_potatoes_on_a_plate_in_a_restaurant_in_Torekov,_Scania,_Sweden_-_July_2016.jpg"], "fotos/retter/v9/d-hamburgerryg.jpg": ["Silar", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:02023_1239_Kassler.jpg"], "fotos/retter/v9/d-hvidkaalssuppe.jpg": ["Scott Teresi", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Simple_vegetable_soup_2009.jpg"], "fotos/retter/v9/d-hindbaersnitter.jpg": ["Nillerdk", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Hindb%C3%A6rsnitte.jpg"], "fotos/retter/v9/d-klejner.jpg": ["Yez Raphn from Bornholm, Denmark", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Klejner_yaz.jpg"], "fotos/retter/v9/d-pebernoedder.jpg": ["Alter Fritz", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Weihnachtspl%C3%A4tzchen_2012_Pfeffern%C3%BCsse_(Alter_Fritz)_15.JPG"], "fotos/retter/v9/d-romkugler.jpg": ["Sebastian Zurkuhl", "CC BY-SA 2.0 de", "https://commons.wikimedia.org/wiki/File:Rumkugeln.jpg"], "fotos/retter/v9/d-bofsandwich.jpg": ["Görlitz", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Danish_Beef_Sandwich.JPG"], "fotos/retter/v9/d-poelserkartoffelsalat.jpg": ["cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:P%C3%B8lser_med_kartoffelsalat.jpg"], "fotos/retter/v9/d-fastelavnsboller.jpg": ["Tomasz Sienicki [user: tsca, mail: tomasz.sienicki at gmail.", "CC BY 2.5", "https://commons.wikimedia.org/wiki/File:Fastelavnsboller_4_(ubt).jpeg"], "fotos/retter/v9/d-snobroed.jpg": ["Dr. Bernd Gross", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Kn%C3%BCppelbrot_4.jpg"], "fotos/retter/v9/d-floedekartofler.jpg": ["Ludovic Péron", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Gratin_dauphinois.jpg"], "fotos/retter/v9/d-kalvefrikasse.jpg": ["Dr. Bernd Gross", "CC BY-SA 3.0 de", "https://commons.wikimedia.org/wiki/File:Blanquette_de_Veau_(3).JPG"], "fotos/retter/v9/d-sammenkogt.jpg": ["Daderot", "CC0", "https://commons.wikimedia.org/wiki/File:Beef_stew_with_potatoes_and_carrots_-_Massachusetts.jpg"], "fotos/retter/v9/d-paneretsvin.jpg": ["Kagor", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Cotoletta_012.jpg"], "fotos/retter/v9/d-kartoffelpostej.jpg": ["jules", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Hassel_Back_Spuds-3.jpg"], "fotos/retter/v9/d-kalvelever.jpg": ["Matti Blume", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fried_liver,_Erfurt_(P1032731).jpg"], "fotos/retter/v9/d-fiskesuppe.jpg": ["JIP", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Fish_soup_in_Pori.jpg"], "fotos/retter/v9/d-aeblegroed.jpg": ["Taken", "CC0", "https://commons.wikimedia.org/wiki/File:Apple-sauce-544676.jpg"], "fotos/retter/v9/d-rabarbergroed.jpg": ["XYZA-2400", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rabarberkompot.jpg"], "fotos/retter/v9/bg-franskbroed.jpg": ["Fæ", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Honey_milk_bread.jpg"], "fotos/retter/v9/bg-rundstykker.jpg": ["Minja Klarić", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Flower-shaped_pull-apart_bread_rolls_in_a_bakery_in_Bosnia_and_Herzegovina_(2026)-bs.jpg"], "fotos/retter/v9/bg-boller.jpg": ["Shisma", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Milchbr%C3%B6tchen_2.jpg"], "fotos/retter/v9/bg-teboller.jpg": ["chooyutshing", "CC BY 2.0", "https://www.flickr.com/photos/25802865@N08/52690011480"], "fotos/retter/v9/bg-foccacia.jpg": ["Fred Benenson", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Focaccia_with_Crumb.jpg"], "fotos/retter/v9/bg-pita.jpg": ["jeffreyw", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Homemade_pitas_(5029847867).jpg"], "fotos/retter/v9/bg-poelsehorn.jpg": ["Shixart1985", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Freshly_baked_rolls_served_with_a_glass_of_milk_on_a_wooden_surface_in_a_cozy_kitchen_setting.jpg"], "fotos/retter/v9/bg-chokoladekage.jpg": ["se kildesiden", "CC0", "https://www.rawpixel.com/image/5926110/photo-image-public-domain-food-chocolate"], "fotos/retter/v9/bg-sandkage.jpg": ["Kim Siever", "Public domain", "https://www.flickr.com/photos/57873306@N00/48680688442"], "fotos/retter/v9/bg-marmorkage.jpg": ["sarahstierch", "CC0", "https://www.flickr.com/photos/7633518@N08/54895896355"], "fotos/retter/v9/bg-citronkage.jpg": ["Acabashi", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Lemon_drizzle_and_coconut_and_lime_cake_Copped_Hall_rackets_court_Epping_Essex_England.jpg"], "fotos/retter/v9/bg-chokomuffins.jpg": ["se kildesiden", "CC0", "https://www.rawpixel.com/image/6034655/photo-image-public-domain-hand-childrens"], "fotos/retter/v9/bg-aebletaerte.jpg": ["Scottish Rural Network", "CC BY 2.0", "https://www.flickr.com/photos/23940549@N03/51618938784"], "fotos/retter/v9/bg-rabarberkage.jpg": ["Robbie Sproule from Montreal, Canada", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Rhubarb_cake_(26914385863).jpg"], "fotos/retter/v9/bg-cheesecake.jpg": ["se kildesiden", "CC0", "https://www.rawpixel.com/image/5969685/cheesecake-slice"], "fotos/retter/v9/bg-blondie.jpg": ["jules", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Brown_Sugar_Blondies.jpg"], "fotos/retter/v9/bg-havrekager.jpg": ["claralieu", "CC BY 2.0", "https://www.flickr.com/photos/189561381@N07/51333497113"], "fotos/retter/v9/bg-finskbroed.jpg": ["Moonhouse", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Finska_pinnar.jpg"], "fotos/retter/v9/bg-marengs.jpg": ["Hagar Or Ringel Maman (הגר אור רינגל ממן)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Vegan_meringue_kisses_(cropped)_1.jpg"], "fotos/retter/v9/bg-kokosmakroner.jpg": ["Jessica from Hove, United Kingdom", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Coconutmacaroons.jpg"], "fotos/retter/v9/bg-muslibarer.jpg": ["se kildesiden", "CC0", "https://www.rawpixel.com/image/5918643/image-public-domain-plant-fruit"], "fotos/retter/v9/bg-knaekbroed.jpg": ["Shisma", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Kn%C3%A4ckebrot_7.jpg"], "fotos/retter/v9/bg-hotdogbroed.jpg": ["Stacy Spensley", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Homemade_whole_wheat_hot_dog_buns.jpg"], "fotos/retter/v9/bg-vandbakkelser.jpg": ["Fumikas Sagisavas", "CC0", "https://commons.wikimedia.org/wiki/File:Cream_puffs.jpg"], "fotos/retter/v9/bg-fragilite.jpg": ["User:Bangin", "CC BY 2.5", "https://commons.wikimedia.org/wiki/File:Strawberry_Pie.jpg"], "fotos/retter/v9/bg-noeddekage.jpg": ["chooyutshing", "Public domain", "https://www.flickr.com/photos/25802865@N08/54672901384"], "fotos/retter/v9/d-lagkage.jpg": ["thefuturistics", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Bl%C3%B8tkake.jpg"], "fotos/retter/v9/bg-banankage.jpg": ["chooyutshing", "Public domain", "https://www.flickr.com/photos/25802865@N08/55348370647"], "fotos/retter/v9/bg-kanelstang.jpg": ["Juhele_CZ", "CC0", "https://www.flickr.com/photos/96541566@N06/51926891393"], "fotos/retter/v9/bg-grovboller.jpg": ["Fumikas Sagisavas", "CC0", "https://commons.wikimedia.org/wiki/File:IKEA_wholemeal_rolls.jpg"]};
var STD_OPSKRIFTER=[
{id:'std-frikadeller',kat:'Kød & fars',navn:'Frikadeller med kartofler, brun sovs og rødkål',foto:'fotos/retter/v9/std-frikadeller.jpg',tid:45,portioner:4,tags:['dansk'],
 ing:['500 g hakket svinekød','1 løg','1 æg','1 dl mælk','3 spsk hvedemel','1 tsk salt','1 knsp peber','1 kg kartofler','3 spsk smør','3 spsk hvedemel','4 dl vand','1 stk bouillonterning','1 tsk madkulør','1 glas rødkål'],
 trin:['Riv løget. Rør kød og salt, og rør løg, æg, mel, mælk og peber i. Lad farsen hvile 15 minutter.','Kog kartoflerne i ca. 20 minutter.','Form frikadeller, og steg dem i smør ca. 6 minutter på hver side, til de er gennemstegte. Tag dem op.','Rør 3 spsk mel i fedtet, pisk vand og bouillon i, og kog sovsen i 5 minutter. Kom kulør i, og smag til.','Varm rødkålen, og server det hele sammen.']},
{id:'std-boller-i-karry',kat:'Ris, korn & grød',navn:'Boller i karry med ris',foto:'fotos/retter/boller.jpg',tid:50,portioner:4,tags:['dansk'],
 ing:['500 g hakket svinekød','1 løg','1 æg','3 spsk hvedemel','1 dl mælk','1 tsk salt','2 spsk smør','2 spsk karry','3 spsk hvedemel','1 dl madlavningsfløde','3 dl ris'],
 trin:['Hak løget fint. Rør kød, salt, halvdelen af løget, æg, 3 spsk mel og mælk til en fars.','Kog ca. 1 liter let saltet vand. Form små boller med en teske og kog dem 8–10 minutter. Tag dem op, og gem 7 dl af kogevandet.','Kog risene efter pakken.','Smelt smørret i en gryde. Svits resten af løget og karryen et minut.','Rør 3 spsk mel i. Pisk kogevandet i lidt ad gangen, og lad sovsen koge 5 minutter.','Rør fløden i, og smag til med salt. Kom bollerne i sovsen og varm dem igennem.','Server med ris.']},
{id:'std-biksemad',kat:'Kød & fars',navn:'Biksemad med spejlæg og rødbeder',foto:'fotos/retter/v9/std-biksemad.jpg',tid:30,portioner:4,tags:['dansk','hurtig','rester'],
 ing:['750 g kogte kartofler','400 g rester af kød eller pølser','2 løg','2 spsk smør','4 æg','1 glas rødbeder','1 tsk salt','1 knsp peber'],
 trin:['Skær kartofler og kød i små tern. Hak løgene.','Steg kartoflerne i smør på en stor pande, til de er gyldne. Det tager ca. 10 minutter.','Kom løg og kød på, og steg 5–8 minutter mere. Smag til med salt og peber.','Steg et spejlæg til hver.','Server med spejlæg, rødbeder og ketchup.']},
{id:'std-aeggekage',kat:'Æg & hurtigt',navn:'Æggekage med bacon',foto:'fotos/retter/v3/std-aeggekage.jpg',tid:25,portioner:4,tags:['dansk','hurtig'],
 ing:['8 æg','2 dl mælk','2 spsk hvedemel','200 g bacon','2 tomater','1 bundt purløg','4 skiver rugbrød','1 tsk salt','1 knsp peber'],
 trin:['Steg baconen sprød på en pande. Læg den på køkkenrulle.','Pisk æg, mælk, mel, salt og peber sammen.','Hæld æggemassen på panden med lidt af fedtet. Læg låg på, og lad den stivne ved svag varme i 10–15 minutter.','Skub forsigtigt kanten ind en gang imellem, så den ikke brænder på.','Top med bacon, tomatbåde og klippet purløg. Server med rugbrød.']},
{id:'std-braendende-kaerlighed',kat:'Kød & fars',navn:'Brændende kærlighed',foto:'fotos/retter/braendende-egen.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['1 kg kartofler','2 dl mælk','50 g smør','250 g bacon','2 løg','1 glas rødbeder','1 tsk salt','1 knsp peber'],
 trin:['Skræl kartoflerne, og kog dem møre i ca. 20 minutter.','Skær bacon i tern og løg i skiver. Steg dem sprøde og gyldne.','Hæld vandet fra kartoflerne. Mos dem med varm mælk og smør. Smag til med salt og peber.','Læg mosen på tallerkenen, og top med bacon og løg.','Server gerne med rødbeder.']},
{id:'std-millionboef',kat:'Kød & fars',navn:'Millionbøf med kartoffelmos',foto:'fotos/retter/millionbof.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['500 g hakket oksekød','1 løg','2 spsk hvedemel','5 dl vand','1 stk bouillonterning','1 spsk tomatpuré','1 kg kartofler','2 dl mælk','25 g smør','1 tsk salt','1 knsp peber'],
 trin:['Skræl kartoflerne, og sæt dem over at koge i ca. 20 minutter.','Brun kødet i en gryde, og del det i små stykker. Kom hakket løg i.','Drys melet over, og rør rundt.','Tilsæt vand, bouillonterning og tomatpuré. Lad det simre 15–20 minutter.','Mos kartoflerne med varm mælk og smør.','Smag kødsovsen til med salt og peber, og server den med mosen.']},
{id:'std-hakkeboef',kat:'Kød & fars',navn:'Hakkebøf med bløde løg, brun sovs og kartofler',foto:'fotos/retter/v3/std-hakkeboef.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['600 g hakket oksekød','3 løg','1 kg kartofler','1 bundt persille','300 g gulerødder','3 spsk smør','3 spsk hvedemel','4 dl vand','1 stk bouillonterning','1 tsk madkulør','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne i ca. 20 minutter. Riv gulerødderne.','Steg løg i ringe bløde og gyldne i smør, ca. 10 minutter. Tag dem op.','Form 4 bøffer, krydr dem, og steg dem ca. 5 minutter på hver side, til de er gennemstegte. Tag dem op.','Rør melet i fedtet, pisk vand og bouillon i, og kog sovsen i 5 minutter. Kom kulør i, og smag til.','Server bøfferne med bløde løg, brun sovs, kartofler med persille og revne gulerødder.']},
{id:'std-porresuppe',kat:'Supper',navn:'Kartoffel-porresuppe',foto:'fotos/retter/porresuppe.jpg',tid:40,portioner:4,tags:['vegetar'],
 ing:['1 kg kartofler','3 porrer','1 løg','2 spsk smør','1,5 l vand','2 stk bouillonterning','1 dl madlavningsfløde','4 skiver brød','1 tsk salt','1 knsp peber'],
 trin:['Rens porrerne, og skær dem i skiver. Skræl kartoflerne, og skær dem i tern. Hak løget.','Svits løg og porrer i smør i 5 minutter.','Kom kartofler, vand og bouillon i. Kog i ca. 20 minutter, til kartoflerne er møre.','Blend suppen, eller mos den med et piskeris.','Rør fløden i, og smag til med salt og peber. Server med brød.']},
{id:'std-gule-aerter',kat:'Supper',navn:'Gule ærter',foto:'fotos/retter/gulearter.jpg',tid:90,portioner:4,tags:['dansk'],
 ing:['500 g gule ærter','1,5 l vand','1 løg','3 gulerødder','2 porrer','400 g medisterpølse','1 tsk timian','4 skiver rugbrød','1 glas sennep','1 tsk salt'],
 trin:['Skyl de flækkede ærter i koldt vand.','Kog ærterne i vandet med det hakkede løg i 45–60 minutter. Fjern skummet undervejs.','Skær gulerødder og porrer i stykker, og kom dem i. Kog 20 minutter mere.','Kog eller steg pølsen, og skær den i skiver.','Smag suppen til med timian og salt. Server med pølsen, sennep og rugbrød.']},
{id:'std-risengroed',kat:'Ris, korn & grød',navn:'Risengrød',foto:'fotos/retter/risengrod.jpg',tid:45,portioner:4,tags:['dansk','vegetar'],
 ing:['2,5 dl grødris','2 dl vand','1 l sødmælk','0,5 tsk salt','2 spsk sukker','1 tsk kanel','25 g smør'],
 trin:['Kog risene i vandet i 2 minutter.','Hæld mælken i, og bring det i kog under omrøring.','Skru helt ned, læg låg på, og lad grøden simre i 35–40 minutter. Rør tit, så den ikke brænder på.','Rør salt i.','Server med kanelsukker og en klat smør.']},
{id:'std-oellebroed',kat:'Ris, korn & grød',navn:'Øllebrød',foto:'fotos/retter/v3/std-oellebroed.jpg',tid:25,portioner:4,tags:['dansk','vegetar','rester'],
 ing:['300 g rugbrød','5 dl hvidtøl','5 dl vand','50 g sukker','1 stk citron','2 dl mælk'],
 trin:['Bræk rugbrødet i stykker. Læg det i blød i vand og hvidtøl i nogle timer eller natten over.','Kog det op, og lad det koge ca. 10 minutter under omrøring.','Pisk eller blend det glat.','Smag til med sukker og revet citronskal.','Server med kold mælk. Godt til gammelt rugbrød.']},
{id:'std-pandekager',kat:'Æg & hurtigt',navn:'Pandekager',foto:'fotos/retter/pandekager.jpg',tid:30,portioner:4,tags:['vegetar','hurtig'],
 ing:['3 æg','2,5 dl hvedemel','5 dl mælk','1 spsk sukker','0,5 tsk salt','25 g smør'],
 trin:['Pisk mel og mælk sammen lidt ad gangen, så der ikke kommer klumper.','Pisk æg, sukker og salt i. Lad dejen hvile 15 minutter.','Smelt lidt smør på en pande ved god varme.','Hæld et tyndt lag dej på, og steg ca. 1 minut på hver side.','Server med sukker, syltetøj eller frugt.']},
{id:'std-kylling-i-karry',kat:'Ris, korn & grød',navn:'Kylling i karry med ris',foto:'fotos/retter/kyllingkarry.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst','1 løg','2 spsk olie','2 spsk karry','1 æble','2 spsk hvedemel','4 dl vand','1 stk bouillonterning','1 dl madlavningsfløde','3 dl ris'],
 trin:['Kog risene efter pakken.','Skær kyllingen i tern, og brun den i olie. Tag den op.','Svits hakket løg og karry i gryden i et minut.','Drys melet over, og pisk vand og bouillonterning i.','Kom æble i tern og kyllingen i. Lad det simre ca. 10 minutter, til kyllingen er gennemstegt.','Rør fløden i, smag til, og server med ris.']},
{id:'std-spaghetti',kat:'Pasta & nudler',navn:'Spaghetti med kødsovs',foto:'fotos/retter/spaghetti.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g hakket oksekød','1 løg','2 fed hvidløg','2 gulerødder','2 dåser hakkede tomater','2 spsk tomatpuré','1 tsk oregano','400 g spaghetti','1 tsk salt','1 knsp peber'],
 trin:['Brun kødet i en gryde.','Kom hakket løg, hvidløg og revne gulerødder i, og steg et par minutter.','Tilsæt tomater, tomatpuré og oregano. Lad det simre i 20 minutter.','Kog spaghettien efter pakken.','Smag sovsen til med salt og peber. Server med revet ost, hvis du har det.']},
{id:'std-chili-sin-carne',kat:'Grønt & vegetar',navn:'Chili sin carne',foto:'fotos/retter/chili.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['1 løg','2 fed hvidløg','1 stk rød peberfrugt','2 gulerødder','2 spsk olie','2 tsk chilipulver','1 tsk spidskommen','2 dåser hakkede tomater','2 dåser kidneybønner','1 dåse majs','3 dl ris','1 tsk salt'],
 trin:['Kog risene efter pakken.','Hak løg og hvidløg. Skær peberfrugt og gulerødder i små tern.','Svits grøntsagerne i olie i 5 minutter. Rør chili og spidskommen i.','Kom tomater, skyllede bønner og majs i.','Lad det simre i 20 minutter. Smag til med salt.','Server med ris og gerne lidt yoghurt naturel.']},
{id:'std-havregroed',kat:'Ris, korn & grød',navn:'Havregrød',foto:'fotos/retter/havregrod.jpg',tid:10,portioner:2,tags:['dansk','vegetar','hurtig'],
 ing:['2 dl havregryn','4 dl vand','1 knsp salt','1 æble','2 dl mælk'],
 trin:['Kom havregryn og vand i en gryde.','Kog op under omrøring, og lad grøden simre 3–5 minutter.','Rør salt i.','Top med æble i tern og kold mælk. Kanel er også godt.']},
{id:'std-lasagne',kat:'Pasta & nudler',navn:'Lasagne',foto:'fotos/retter/lasagne.jpg',tid:75,portioner:4,tags:[],
 ing:['500 g hakket oksekød','1 løg','2 fed hvidløg','2 gulerødder','2 dåser hakkede tomater','2 spsk tomatpuré','1 tsk oregano','250 g lasagneplader','50 g smør','4 spsk hvedemel','7 dl mælk','100 g revet ost','1 tsk salt','1 knsp peber'],
 trin:['Brun kødet i en gryde. Kom hakket løg, hvidløg og revne gulerødder i.','Tilsæt tomater, tomatpuré og oregano. Lad kødsovsen simre 15 minutter. Smag til med salt og peber.','Lav hvid sovs: Smelt smørret, rør melet i, og pisk mælken i lidt ad gangen. Kog 3 minutter under omrøring.','Læg lag i et ovnfast fad: kødsovs, lasagneplader, hvid sovs. Gentag, og slut med hvid sovs.','Drys osten over. Bag ved 200 °C i ca. 35 minutter, til pladerne er møre.']},
{id:'std-tomatsuppe',kat:'Supper',navn:'Tomatsuppe',foto:'fotos/retter/tomatsuppe.jpg',tid:30,portioner:4,tags:['vegetar','hurtig'],
 ing:['1 løg','2 fed hvidløg','2 spsk olie','2 dåser hakkede tomater','1 l vand','1 stk bouillonterning','1 dl madlavningsfløde','1 tsk sukker','1 tsk salt','1 knsp peber'],
 trin:['Hak løg og hvidløg, og svits dem i olie i 3 minutter.','Kom tomater, vand og bouillon i. Kog i 15 minutter.','Blend suppen glat.','Rør fløde og sukker i, og smag til med salt og peber.','Server med brød – eller kogte makaroner i suppen.']},
{id:'std-linsesuppe',kat:'Supper',navn:'Rød linsesuppe',foto:'fotos/retter/linsesuppe.jpg',tid:30,portioner:4,tags:['vegetar','hurtig'],
 ing:['250 g røde linser','1 løg','2 gulerødder','2 fed hvidløg','2 spsk olie','2 tsk karry','1 dåse hakkede tomater','1 l vand','1 stk bouillonterning','1 tsk salt'],
 trin:['Hak løg og hvidløg, og skær gulerødderne i små tern.','Svits grøntsagerne i olie med karry i 3 minutter.','Skyl linserne, og kom dem i gryden med tomater, vand og bouillon.','Kog i 15–20 minutter, til linserne er helt møre.','Blend suppen, eller lad den være grov. Smag til med salt.']},
{id:'std-stegt-ris',kat:'Ris, korn & grød',navn:'Stegte ris med æg',foto:'fotos/retter/stegtris.jpg',tid:20,portioner:2,tags:['vegetar','hurtig','rester'],
 ing:['5 dl kogte ris','3 æg','1 løg','200 g frosne ærter','2 spsk olie','3 spsk soja'],
 trin:['Brug gerne ris fra i går – de bliver bedst.','Hak løget, og steg det i olie på en stor pande.','Kom ris og ærter på, og steg ved høj varme i 5 minutter.','Skub risene til side, slå æggene ud på panden, og rør dem til de stivner.','Bland det hele, og smag til med soja.']},
{id:'std-carbonara',kat:'Pasta & nudler',navn:'Pasta carbonara',foto:'fotos/retter/carbonara.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g spaghetti','200 g bacon','3 æg','100 g revet parmesan','1 knsp peber','1 tsk salt'],
 trin:['Kog spaghettien i saltet vand efter pakken. Gem 1 dl af kogevandet.','Steg baconen sprød i tern.','Pisk æg og ost sammen i en skål.','Hæld vandet fra pastaen, og kom den på panden med baconen. Tag panden af varmen.','Rør æggeblandingen og lidt kogevand i, så det bliver cremet. Drys med peber.']},
{id:'std-shakshuka',kat:'Æg & hurtigt',navn:'Shakshuka',foto:'fotos/retter/shakshuka.jpg',tid:25,portioner:2,tags:['vegetar','hurtig'],
 ing:['1 løg','1 stk rød peberfrugt','2 fed hvidløg','2 spsk olie','1 tsk spidskommen','1 tsk paprika','1 dåse hakkede tomater','4 æg','1 tsk salt'],
 trin:['Hak løg, peberfrugt og hvidløg, og steg dem bløde i olie.','Rør krydderierne i, og kom tomaterne på. Lad det simre 8 minutter.','Lav 4 huller i sovsen, og slå et æg ud i hvert.','Læg låg på, og lad æggene stivne i 5–7 minutter.','Server med brød direkte fra panden.']},
{id:'std-tacos',kat:'Mexicansk & street food',navn:'Tacos',foto:'fotos/retter/tacos.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['500 g hakket oksekød','1 løg','2 tsk chilipulver','1 tsk spidskommen','1 dåse hakkede tomater','8 stk tortillas','1 stk iceberg','2 tomater','100 g revet ost','1 tsk salt'],
 trin:['Brun kødet med hakket løg.','Rør krydderier og tomater i, og lad det simre 10 minutter. Smag til med salt.','Snit salat og tomater.','Varm tortillas på en tør pande.','Fyld tortillas med kød, salat, tomat og ost.']},
{id:'std-pizza',kat:'Mexicansk & street food',navn:'Hjemmelavet pizza',foto:'fotos/retter/pizza.jpg',tid:60,portioner:4,tags:['vegetar'],
 ing:['5 dl hvedemel','2,5 dl vand','25 g gær','2 spsk olie','1 tsk salt','1 dåse hakkede tomater','1 tsk oregano','200 g revet mozzarella'],
 trin:['Rør gæren ud i lunkent vand. Tilsæt olie, salt og mel, og ælt dejen smidig.','Lad dejen hæve tildækket i 30 minutter.','Rul dejen ud på en bageplade med bagepapir.','Smør tomat med oregano på, og drys osten over. Kom gerne rester af grøntsager på.','Bag ved 225 °C i 12–15 minutter.']},
{id:'std-fiskefrikadeller',kat:'Fisk',navn:'Fiskefrikadeller med kartofler og remoulade',foto:'fotos/retter/v3/std-fiskefrikadeller.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['500 g fiskefars','1 løg','1 æg','2 spsk hvedemel','1 dl mælk','2 spsk smør','1 kg kartofler','1 stk citron','1 dl remoulade','1 tsk salt'],
 trin:['Kog kartoflerne møre i ca. 20 minutter.','Rør fiskefarsen med revet løg, æg, mel og mælk. Smag til med salt.','Form frikadeller med en spiseske.','Steg dem i smør ved middel varme i ca. 4 minutter på hver side.','Server med kartofler, citronbåde og gerne remoulade.']},
{id:'std-stegt-flaesk',kat:'Kød & fars',navn:'Stegt flæsk med persillesovs',foto:'fotos/retter/v9/std-stegt-flaesk.jpg',tid:45,portioner:4,tags:['dansk'],
 ing:['800 g skiver af stegeflæsk','1 kg kartofler','30 g smør','3 spsk hvedemel','5 dl mælk','1 bundt persille','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne møre i ca. 20 minutter.','Drys flæsket med salt, og steg det sprødt på en pande eller i ovnen ved 200 °C i ca. 25 minutter.','Lav sovsen: Smelt smørret, rør melet i, og pisk mælken i lidt ad gangen. Kog 5 minutter.','Rør hakket persille i sovsen, og smag til med salt og peber.','Server flæsk med kartofler og persillesovs.']},
{id:'std-wraps',kat:'Mexicansk & street food',navn:'Kyllingewraps',foto:'fotos/retter/wraps.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['400 g kyllingebryst','1 spsk olie','1 tsk paprika','8 stk tortillas','1 stk iceberg','2 tomater','1 agurk','2 dl creme fraiche','1 tsk salt'],
 trin:['Skær kyllingen i strimler, krydr med paprika og salt, og steg dem gennem i olie.','Snit salat, tomat og agurk.','Varm tortillas kort på en tør pande.','Smør creme fraiche på, og fyld med kylling og grønt.','Rul dem sammen – perfekt som madpakke.']},
{id:'std-pasta-pesto',kat:'Pasta & nudler',navn:'Pasta med pesto',foto:'fotos/retter/pesto.jpg',tid:15,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','1 glas grøn pesto','200 g frosne ærter','50 g revet parmesan','1 tsk salt'],
 trin:['Kog pastaen i saltet vand efter pakken. Kom ærterne i de sidste 2 minutter.','Gem lidt kogevand, og hæld resten fra.','Rør pesto og lidt kogevand i pastaen.','Drys osten over og server.']},
{id:'std-kyllingesuppe',kat:'Supper',navn:'Kyllingesuppe med nudler',foto:'fotos/retter/v3/std-kyllingesuppe.jpg',tid:35,portioner:4,tags:[],
 ing:['400 g kyllingebryst','1 løg','3 gulerødder','2 stilke selleri','1,5 l vand','2 stk bouillonterning','150 g nudler','1 tsk salt'],
 trin:['Hak løget, og skær gulerødder og selleri i skiver.','Kog vand og bouillon op, og kom grøntsagerne i. Kog 10 minutter.','Skær kyllingen i tern, kom den i, og kog i 10 minutter, til den er gennemkogt.','Kom nudlerne i de sidste 4 minutter.','Smag til med salt.']},
{id:'std-aeblecrumble',kat:'Kage & dessert',navn:'Æblecrumble',foto:'fotos/retter/aeblecrumble.jpg',tid:40,portioner:4,tags:['vegetar'],
 ing:['6 æbler','2 spsk sukker','1 tsk kanel','100 g hvedemel','100 g havregryn','100 g sukker','100 g smør'],
 trin:['Skræl æblerne, skær dem i både, og læg dem i et ovnfast fad. Drys med sukker og kanel.','Smuldr mel, havregryn, sukker og smør sammen med fingrene.','Fordel smuldret over æblerne.','Bag ved 200 °C i ca. 25 minutter, til toppen er gylden.','Server lun – gerne med lidt yoghurt.']},
{id:'std-kyllingepasta',kat:'Pasta & nudler',navn:'Cremet kyllingepasta med bacon og champignon',foto:'fotos/retter/kyllingpasta.jpg',tid:30,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','400 g kyllingebryst','150 g bacon','250 g champignon','1 løg','2 fed hvidløg','1 spsk olie','2,5 dl madlavningsfløde','50 g revet parmesan','1 tsk salt','1 knsp peber'],
 trin:['Kog pastaen i saltet vand efter pakken.','Skær kylling i tern, og steg den gennem i olie. Tag den af panden.','Steg bacon i tern, og kom champignon i skiver, hakket løg og hvidløg på.','Hæld fløden på, og lad det simre 3 minutter. Kom kyllingen i igen.','Vend pastaen i sovsen, drys ost over, og smag til med salt og peber.']},
{id:'std-wok',kat:'Pasta & nudler',navn:'Wok med kylling, grøntsager og nudler',foto:'fotos/retter/v9/std-wok.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['250 g nudler','400 g kyllingebryst','2 spsk olie','1 løg','2 gulerødder','1 stk rød peberfrugt','200 g broccoli','2 fed hvidløg','4 spsk soja','1 spsk sød chilisauce'],
 trin:['Kog nudlerne efter pakken, og skyl dem i koldt vand.','Skær kylling og grøntsager i tynde strimler.','Steg kyllingen ved høj varme i olie på en wok eller stor pande, til den er gennemstegt.','Kom grøntsager og hvidløg på, og steg 4 minutter – de skal stadig være sprøde.','Vend nudler, soja og chilisauce i, og varm det hele igennem.']},
{id:'std-spejlaeg-rugbroed',kat:'Æg & hurtigt',navn:'Spejlæg på rugbrød med avocado',foto:'fotos/retter/spejlaeg.jpg',tid:10,portioner:2,tags:['vegetar','hurtig'],
 ing:['4 skiver rugbrød','2 stk avocado','4 æg','1 spsk smør','1 knsp salt','1 knsp peber','1 knsp chiliflager'],
 trin:['Skær avocadoerne over, tag stenen ud, og mos kødet med en gaffel. Smag til med salt.','Smør avocado på rugbrødet.','Steg æggene i smør ved middel varme, til hviden er stiv.','Læg et spejlæg på hver skive, og drys med peber og lidt chili.']},
{id:'std-tunsalat-pita',kat:'Fisk',navn:'Tunsalat i pita',foto:'fotos/retter/tunsalat.jpg',tid:10,portioner:2,tags:['hurtig'],
 ing:['1 dåse tun i vand','2 spsk mayonnaise','2 spsk creme fraiche','0,5 løg','1 dåse majs','4 stk pitabrød','1 stk iceberg','1 knsp salt','1 knsp peber'],
 trin:['Hæld vandet fra tun og majs.','Hak løget meget fint.','Rør tun, mayonnaise, creme fraiche, løg og majs sammen. Smag til med salt og peber.','Rist pitabrødene kort, og skær dem op.','Fyld dem med salat og tunsalat.']},
{id:'std-omelet',kat:'Æg & hurtigt',navn:'Omelet med skinke, ost og purløg',foto:'fotos/retter/omelet.jpg',tid:10,portioner:1,tags:['hurtig'],
 ing:['3 æg','2 spsk mælk','50 g skinke','30 g revet ost','1 spsk purløg','1 tsk smør','1 knsp salt'],
 trin:['Pisk æg, mælk og salt sammen.','Smelt smørret på en pande ved middel varme, og hæld æggene på.','Træk forsigtigt æggemassen ind mod midten, så den stivner jævnt.','Drys skinke, ost og klippet purløg på den ene halvdel.','Fold omeletten sammen, og lad osten smelte et øjeblik.']},
{id:'std-tortillapizza',kat:'Mexicansk & street food',navn:'Tortilla-pizza',foto:'fotos/retter/v3/std-tortillapizza.jpg',tid:15,portioner:2,tags:['hurtig'],
 ing:['4 stk tortillas','4 spsk tomatpuré','1 tsk oregano','100 g skinke','150 g revet mozzarella'],
 trin:['Tænd ovnen på 225 °C.','Læg tortillas på en bageplade med bagepapir.','Rør tomatpuré med lidt vand og oregano, og smør det tyndt på.','Fordel skinke og ost – eller rester fra køleskabet.','Bag 6–8 minutter, til osten er smeltet og kanten sprød.']},
{id:'std-burgere',kat:'Kød & fars',navn:'Hjemmelavede burgere med ovnkartofler',foto:'fotos/retter/burger.jpg',tid:45,portioner:4,tags:[],
 ing:['500 g hakket oksekød','4 stk burgerboller','1 kg kartofler','2 spsk olie','1 stk iceberg','2 tomater','1 løg','4 skiver ost','4 spsk ketchup','1 tsk salt','1 knsp peber'],
 trin:['Tænd ovnen på 220 °C. Skær kartoflerne i både, vend dem i olie og salt, og bag dem i ca. 35 minutter.','Form kødet til 4 bøffer, lidt større end bollerne. Drys med salt og peber.','Steg bøfferne 3–4 minutter på hver side. Læg ost på til sidst.','Rist bollerne, og snit salat, tomat og løg.','Byg burgerne med ketchup og grønt, og server med ovnkartofler.']},
{id:'std-chili-con-carne',kat:'Kød & fars',navn:'Chili con carne',foto:'fotos/retter/chilicon.jpg',tid:40,portioner:4,tags:[],
 ing:['500 g hakket oksekød','1 løg','2 fed hvidløg','1 stk rød peberfrugt','2 tsk chilipulver','1 tsk spidskommen','2 dåser hakkede tomater','2 dåser kidneybønner','3 dl ris','2 dl creme fraiche','150 g nachos','1 tsk salt'],
 trin:['Kog risene efter pakken.','Brun kødet i en gryde med hakket løg, hvidløg og peberfrugt.','Rør chili og spidskommen i, og kom tomater og skyllede bønner i.','Lad det simre i 20 minutter. Smag til med salt.','Server med ris, creme fraiche og nachos.']},
{id:'std-dhal',kat:'Ris, korn & grød',navn:'Dhal (indisk linsegryde) med naanbrød',foto:'fotos/retter/dhal.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['250 g røde linser','1 løg','3 fed hvidløg','1 spsk frisk ingefær','2 spsk olie','2 tsk karry','1 tsk gurkemeje','1 dåse kokosmælk','6 dl vand','1 stk bouillonterning','4 stk naanbrød','1 tsk salt'],
 trin:['Hak løg, hvidløg og ingefær, og svits dem i olie med karry og gurkemeje i 2 minutter.','Skyl linserne, og kom dem i gryden med kokosmælk, vand og bouillon.','Kog i ca. 20 minutter under omrøring, til linserne er møre og gryden tyk.','Smag til med salt.','Varm naanbrødene i ovnen, og server dem til.']},
{id:'std-groentsagstaerte',kat:'Grønt & vegetar',navn:'Grøntsagstærte med feta og spinat',foto:'fotos/retter/taerte.jpg',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 pakke færdig tærtedej','250 g frossen spinat','150 g feta','1 løg','4 æg','2 dl mælk','1 knsp muskatnød','1 tsk salt','1 knsp peber'],
 trin:['Tænd ovnen på 200 °C. Læg dejen i en tærteform, og prik bunden med en gaffel.','Tø spinaten op, og pres vandet ud. Hak løget, og steg det blødt.','Fordel spinat, løg og smuldret feta i bunden.','Pisk æg, mælk, salt, peber og muskat sammen, og hæld det over.','Bag tærten i ca. 35 minutter, til fyldet er stivnet og gyldent.']},
{id:'std-quesadillas',kat:'Mexicansk & street food',navn:'Quesadillas med bønner, majs og cheddar',foto:'fotos/retter/quesadilla.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['8 stk tortillas','1 dåse sorte bønner','1 dåse majs','150 g revet cheddar','1 tsk spidskommen','1 spsk olie','2 dl creme fraiche'],
 trin:['Skyl bønner og majs, og bland dem med spidskommen.','Drys ost, bønner og majs på 4 tortillas, og læg en tortilla ovenpå hver.','Steg dem på en pande med lidt olie, ca. 2–3 minutter på hver side, til osten smelter.','Skær dem i trekanter, og server med creme fraiche.']},
{id:'std-falafel-pita',kat:'Mexicansk & street food',navn:'Pita med falafel og dressing',foto:'fotos/retter/v9/std-falafel-pita.jpg',tid:30,portioner:4,tags:['vegetar'],
 ing:['2 dåser kikærter','1 løg','2 fed hvidløg','1 bundt persille','2 tsk spidskommen','3 spsk hvedemel','3 spsk olie','4 stk pitabrød','2 dl yoghurt naturel','1 agurk','2 tomater','1 tsk salt'],
 trin:['Hæld vandet fra kikærterne, og blend dem groft med løg, hvidløg, persille, spidskommen, mel og salt.','Form små boller, og tryk dem lidt flade.','Steg dem i olie på en pande, ca. 3 minutter på hver side, til de er sprøde.','Rør yoghurt med lidt revet agurk og salt til en dressing.','Fyld pitabrødene med falafel, tomat, agurk og dressing.']},
{id:'w-sursoed',kat:'Wok',navn:'Sur-sød svinekød i wok',foto:'fotos/retter/v4/w-sursoed.jpg',tid:35,portioner:4,tags:['wok'],
 ing:['500 g svinefilet','2 spsk majsstivelse','1 æg','1 peberfrugt','1 løg','1 dåse ananas i stykker','3 spsk ketchup','2 spsk eddike','2 spsk sukker','2 spsk soja','4 spsk rapsolie','3 dl ris'],
 trin:['Kog risene efter pakken.','Skær kødet i tern. Vend det i æg og 1 spsk majsstivelse.','Varm olien i wokken. Steg kødet i 2 omgange, til det er gyldent og gennemstegt. Tag det op.','Skær peberfrugt og løg i stykker, og steg dem 2–3 minutter.','Rør ketchup, eddike, sukker, soja, 1 dl ananassaft og 1 spsk majsstivelse sammen. Hæld det i wokken med ananas.','Lad sovsen koge op, til den bliver tyk og blank. Vend kødet i.','Server med ris.']},
{id:'w-kungpao',kat:'Wok',navn:'Kung pao kylling',foto:'fotos/retter/v4/w-kungpao.jpg',tid:30,portioner:4,tags:['wok','hurtig'],
 ing:['500 g kyllingebryst','2 spsk soja','1 spsk majsstivelse','1 spsk eddike','1 spsk sukker','3 fed hvidløg','20 g frisk ingefær','1 peberfrugt','4 forårsløg','75 g peanuts','1 tsk chiliflager','3 spsk rapsolie','3 dl ris'],
 trin:['Kog risene efter pakken.','Skær kyllingen i tern. Vend den i 1 spsk soja og majsstivelsen.','Rør resten af sojaen, eddike, sukker og 3 spsk vand sammen til sovs.','Varm olien i wokken. Steg kyllingen, til den er gennemstegt. Tag den op.','Steg hakket hvidløg, ingefær, chili og peberfrugt 1–2 minutter.','Kom kylling, sovs, peanuts og forårsløg i, og lad det koge op et minut.','Server med ris.']},
{id:'w-cashew',kat:'Wok',navn:'Kylling med cashewnødder',foto:'fotos/retter/v4/w-cashew.jpg',tid:30,portioner:4,tags:['wok','hurtig'],
 ing:['500 g kyllingebryst','100 g cashewnødder','1 løg','1 peberfrugt','2 fed hvidløg','3 spsk soja','2 spsk østerssauce','1 tsk sukker','1 spsk majsstivelse','3 spsk rapsolie','3 dl ris'],
 trin:['Kog risene efter pakken.','Rist cashewnødderne på en tør wok, til de er gyldne. Tag dem op.','Skær kyllingen i strimler og vend dem i majsstivelsen.','Varm olien. Steg kyllingen gennem. Tag den op.','Steg løg, peberfrugt og hvidløg 2–3 minutter.','Kom kylling, soja, østerssauce, sukker og 3 spsk vand i. Lad det koge op.','Vend cashewnødderne i, og server med ris.']},
{id:'w-broccolibeef',kat:'Wok',navn:'Oksekød med broccoli',foto:'fotos/retter/v4/w-broccolibeef.jpg',tid:25,portioner:4,tags:['wok','hurtig'],
 ing:['400 g oksekød i strimler','1 broccoli','2 fed hvidløg','15 g frisk ingefær','4 spsk soja','2 spsk østerssauce','1 tsk sukker','1 spsk majsstivelse','3 spsk rapsolie','3 dl ris'],
 trin:['Kog risene efter pakken.','Vend kødet i 1 spsk soja og majsstivelsen.','Del broccolien i små buketter. Kog dem 2 minutter, og hæld vandet fra.','Varm olien i wokken. Steg kødet hurtigt ved høj varme i 2 omgange. Tag det op.','Steg hvidløg og ingefær et halvt minut.','Kom broccoli, kød, resten af sojaen, østerssauce, sukker og 1 dl vand i. Lad det koge op, til sovsen er tyk.','Server med ris.']},
{id:'w-tofu',kat:'Wok',navn:'Wok med tofu og grøntsager',foto:'fotos/retter/v4/w-tofu.jpg',tid:30,portioner:4,tags:['wok','vegetar'],
 ing:['400 g fast tofu','2 spsk majsstivelse','500 g frosne wokgrøntsager','2 fed hvidløg','15 g frisk ingefær','4 spsk soja','1 spsk sesamolie','1 spsk sukker','3 spsk rapsolie','250 g hvede- eller ægnudler'],
 trin:['Pres vandet ud af tofuen med køkkenrulle. Skær den i tern, og vend dem i majsstivelsen.','Kog nudlerne efter pakken.','Varm olien i wokken. Steg tofuen sprød på alle sider. Tag den op.','Steg hvidløg, ingefær og grøntsagerne 4–5 minutter.','Rør soja, sesamolie og sukker sammen. Kom det i wokken med nudler og tofu.','Vend det hele godt sammen og server.']},
{id:'w-nasigoreng',kat:'Wok',navn:'Nasi goreng (stegte ris)',foto:'fotos/retter/v4/w-nasigoreng.jpg',tid:30,portioner:4,tags:['wok','rester'],
 ing:['3 dl ris','300 g kyllingebryst','1 løg','2 fed hvidløg','1 peberfrugt','100 g frosne ærter','3 spsk soja','1 spsk ketjap manis eller sød soja','1 tsk chiliflager','4 æg','3 spsk rapsolie'],
 trin:['Kog risene dagen før, eller kog dem og lad dem køle helt af.','Skær kyllingen i små stykker. Hak løg og hvidløg, og skær peberfrugten i tern.','Varm olien i wokken. Steg kyllingen gennem.','Kom løg, hvidløg, chili, peberfrugt og ærter i, og steg 3 minutter.','Kom risene i, og steg dem varme. Rør soja og ketjap manis i.','Steg et spejlæg til hver, og læg det ovenpå.']},
{id:'w-krapao',kat:'Wok',navn:'Pad kra pao (thai basilikum-kylling)',foto:'fotos/retter/v4/w-krapao.jpg',tid:20,portioner:4,tags:['wok','hurtig'],
 ing:['500 g hakket kylling','4 fed hvidløg','2 røde chili','1 løg','2 spsk soja','1 spsk østerssauce','1 spsk fiskesauce','1 tsk sukker','1 bundt thai basilikum','3 spsk rapsolie','4 æg','3 dl ris'],
 trin:['Kog risene efter pakken.','Knus hvidløg og chili, og skær løget i både.','Varm olien i wokken. Steg hvidløg og chili et halvt minut.','Kom kødet i, og steg det, til det er gennemstegt. Kom løget i.','Rør soja, østerssauce, fiskesauce, sukker og 3 spsk vand i.','Vend basilikum i til sidst.','Steg et spejlæg til hver. Server med ris.']},
{id:'w-mapo',kat:'Wok',navn:'Mapo tofu',foto:'fotos/retter/v4/w-mapo.jpg',tid:25,portioner:4,tags:['wok','hurtig'],
 ing:['400 g blød tofu','200 g hakket svinekød','2 spsk chili-bønnepasta (doubanjiang)','2 fed hvidløg','15 g frisk ingefær','2 spsk soja','1 spsk majsstivelse','3 forårsløg','2 spsk rapsolie','3 dl ris'],
 trin:['Kog risene efter pakken.','Skær tofuen i tern på 2 cm.','Varm olien i wokken. Steg kødet, til det er brunt.','Kom chili-bønnepasta, hvidløg og ingefær i, og steg et minut.','Hæld 2,5 dl vand og soja i. Kom tofuen i forsigtigt, og lad det simre 5 minutter.','Rør majsstivelsen ud i lidt koldt vand, og rør det i, så sovsen bliver tyk.','Drys med forårsløg og server med ris.']},
{id:'w-kaal',kat:'Wok',navn:'Wok med hakket svinekød og hvidkål',foto:'fotos/retter/v4/w-kaal.jpg',tid:25,portioner:4,tags:['wok','billig','hurtig'],
 ing:['500 g hakket svinekød','500 g hvidkål','2 gulerødder','2 fed hvidløg','15 g frisk ingefær','4 spsk soja','1 spsk sukker','1 tsk chiliflager','2 spsk rapsolie','3 dl ris'],
 trin:['Kog risene efter pakken.','Snit kålen fint, og skær gulerødderne i tynde strimler.','Varm olien i wokken. Steg kødet brunt.','Kom hvidløg, ingefær og chili i, og steg et minut.','Kom kål og gulerødder i, og steg 5 minutter, til kålen er blød men stadig sprød.','Rør soja og sukker i. Server med ris.']},
{id:'w-ingefaer',kat:'Wok',navn:'Ingefær-kylling med forårsløg',foto:'fotos/retter/v9/w-ingefaer.jpg',tid:25,portioner:4,tags:['wok','hurtig'],
 ing:['500 g kyllingebryst','40 g frisk ingefær','6 forårsløg','2 fed hvidløg','3 spsk soja','1 spsk østerssauce','1 tsk sukker','1 spsk majsstivelse','3 spsk rapsolie','3 dl ris'],
 trin:['Kog risene efter pakken.','Skær kyllingen i tynde skiver, og vend dem i majsstivelsen.','Skær ingefæren i tynde strimler og forårsløgene i stykker.','Varm olien i wokken. Steg kyllingen gennem. Tag den op.','Steg ingefær og hvidløg et minut. Kom forårsløg i.','Kom kyllingen tilbage med soja, østerssauce, sukker og 3 spsk vand. Lad det koge op.','Server med ris.']},
{id:'w-rejer',kat:'Wok',navn:'Wok med rejer og grøntsager',foto:'fotos/retter/v4/w-rejer.jpg',tid:20,portioner:4,tags:['wok','hurtig'],
 ing:['400 g frosne, pillede rejer','500 g frosne wokgrøntsager','2 fed hvidløg','15 g frisk ingefær','3 spsk soja','2 spsk sød chilisauce','1 lime','2 spsk rapsolie','250 g risnudler'],
 trin:['Tø rejerne op i koldt vand, og dup dem tørre.','Læg nudlerne i kogende vand efter pakken.','Varm olien i wokken. Steg hvidløg og ingefær et halvt minut.','Kom grøntsagerne i, og steg 4 minutter.','Kom rejerne i, og steg 2 minutter, til de er varme.','Rør soja, chilisauce og saft af limen i. Vend nudlerne i og server.']},
{id:'w-aegnudler',kat:'Wok',navn:'Stegte nudler med æg og kål',foto:'fotos/retter/v4/w-aegnudler.jpg',tid:20,portioner:4,tags:['wok','billig','hurtig','vegetar'],
 ing:['250 g hvede- eller ægnudler','4 æg','300 g hvidkål','2 gulerødder','4 forårsløg','2 fed hvidløg','4 spsk soja','1 spsk sukker','1 spsk sesamolie','2 spsk rapsolie'],
 trin:['Kog nudlerne efter pakken. Skyl dem i koldt vand.','Snit kålen fint, riv gulerødderne og skær forårsløgene i ringe.','Varm olien i wokken. Pisk æggene og rør dem til røræg. Tag dem op.','Steg hvidløg, kål og gulerødder 4 minutter.','Kom nudlerne i med soja, sukker og sesamolie, og steg 2 minutter.','Vend æg og forårsløg i og server.']},
{id:'w-teriyaki',kat:'Wok',navn:'Teriyaki-kylling fra wokken med ris',foto:'fotos/retter/v4/w-teriyaki.jpg',tid:25,portioner:4,tags:['wok','hurtig'],
 ing:['500 g kyllingebryst','1 dl teriyakisauce','1 broccoli','2 gulerødder','1 spsk sesamfrø','2 spsk rapsolie','3 dl ris'],
 trin:['Kog risene efter pakken.','Skær kyllingen i tern, broccolien i små buketter og gulerødderne i tynde skiver.','Varm olien i wokken. Steg kyllingen gyldenbrun og gennemstegt.','Kom grøntsagerne og 3 spsk vand i, og steg 4 minutter.','Hæld teriyakisaucen i, og lad det koge, til sovsen klæber til kødet.','Drys med sesamfrø, og server med ris.']},
{id:'s-minestrone',kat:'Billigt & sundt',navn:'Minestrone (italiensk grøntsagssuppe)',foto:'fotos/retter/v4/s-minestrone.jpg',tid:45,portioner:4,tags:['billig','sund','vegetar'],
 ing:['1 løg','2 gulerødder','2 stilke bladselleri','1 squash','2 fed hvidløg','1 dåse hakkede tomater','1 dåse hvide bønner','100 g kort pasta','1 l grøntsagsbouillon','2 spsk olivenolie','1 tsk tørret oregano','1 tsk salt','1 knsp peber'],
 trin:['Skær løg, gulerødder, selleri og squash i små tern. Hak hvidløget.','Varm olien i en gryde. Svits løg, gulerødder og selleri 5 minutter.','Kom hvidløg, squash og oregano i, og svits 2 minutter.','Hæld tomater og bouillon i. Lad det koge 15 minutter.','Kom pasta og bønner (uden vand) i, og kog, til pastaen er mør.','Smag til med salt og peber. Server med brød.']},
{id:'s-gulerodssuppe',kat:'Billigt & sundt',navn:'Gulerodssuppe med ingefær',foto:'fotos/retter/v4/s-gulerodssuppe.jpg',tid:35,portioner:4,tags:['billig','sund','vegetar'],
 ing:['800 g gulerødder','1 løg','2 fed hvidløg','20 g frisk ingefær','1 l grøntsagsbouillon','1 dl kokosmælk','2 spsk olivenolie','1 tsk salt','1 knsp peber'],
 trin:['Skræl gulerødderne og skær dem i skiver. Hak løg, hvidløg og ingefær.','Varm olien i en gryde. Svits løg, hvidløg og ingefær 3 minutter.','Kom gulerødder og bouillon i. Lad det koge 20 minutter, til gulerødderne er helt møre.','Blend suppen glat.','Rør kokosmælken i, og smag til med salt og peber.','Server med brød.']},
{id:'s-blomkaalssuppe',kat:'Billigt & sundt',navn:'Blomkålssuppe',foto:'fotos/retter/v4/s-blomkaalssuppe.jpg',tid:35,portioner:4,tags:['billig','sund','vegetar'],
 ing:['1 blomkål','2 kartofler','1 løg','1 l grøntsagsbouillon','1 dl mælk','1 spsk smør','1 tsk salt','1 knsp peber','1 knsp muskatnød'],
 trin:['Del blomkålen i buketter. Skræl og skær kartoflerne i tern. Hak løget.','Smelt smørret i en gryde, og svits løget blødt.','Kom blomkål, kartofler og bouillon i. Kog i 20 minutter.','Blend suppen glat, og rør mælken i.','Smag til med salt, peber og muskatnød.','Server med brød.']},
{id:'s-chana',kat:'Billigt & sundt',navn:'Chana masala (kikærtecurry)',foto:'fotos/retter/v4/s-chana.jpg',tid:35,portioner:4,tags:['billig','sund','vegetar'],
 ing:['2 dåser kikærter','1 dåse hakkede tomater','2 løg','3 fed hvidløg','20 g frisk ingefær','2 tsk garam masala','1 tsk stødt spidskommen','1 tsk gurkemeje','½ tsk stødt chili','2 spsk rapsolie','1 tsk salt','3 dl ris'],
 trin:['Kog risene efter pakken.','Hak løg, hvidløg og ingefær fint.','Varm olien i en gryde. Steg løgene gyldne i ca. 8 minutter.','Kom hvidløg, ingefær og krydderier i, og steg et minut.','Kom tomater og kikærter (uden vand) i med 1 dl vand. Lad det simre 15 minutter.','Smag til med salt. Server med ris.']},
{id:'s-tabbouleh',kat:'Billigt & sundt',navn:'Tabbouleh med bulgur',foto:'fotos/retter/v4/s-tabbouleh.jpg',tid:25,portioner:4,tags:['billig','sund','vegetar'],
 ing:['200 g bulgur','4 tomater','1 agurk','4 forårsløg','1 bundt persille','1 bundt mynte','1 citron','4 spsk olivenolie','1 tsk salt'],
 trin:['Kom bulguren i en skål, og hæld 4 dl kogende vand over. Læg låg på, og lad den trække 15 minutter.','Skær tomater og agurk i små tern. Skær forårsløgene i ringe.','Hak persille og mynte fint.','Løs bulguren op med en gaffel, og lad den køle lidt af.','Vend grøntsager og krydderurter i.','Rør saft af citronen, olie og salt i. Server som den er, eller til kød.']},
{id:'s-hummus',kat:'Billigt & sundt',navn:'Hjemmelavet hummus med grøntsager og pita',foto:'fotos/retter/v4/s-hummus.jpg',tid:15,portioner:4,tags:['billig','sund','vegetar','hurtig'],
 ing:['2 dåser kikærter','3 spsk tahin','1 citron','1 fed hvidløg','3 spsk olivenolie','1 tsk stødt spidskommen','1 tsk salt','3 gulerødder','1 agurk','1 peberfrugt','4 pitabrød'],
 trin:['Hæld kikærterne i en si, og gem lidt af vandet.','Blend kikærter, tahin, saft af citronen, hvidløg, olie, spidskommen og salt.','Kom lidt af kikærtevandet i, til hummusen er glat og blød.','Skær gulerødder, agurk og peberfrugt i stave.','Rist pitabrødene.','Server hummus med grøntsager og pita.']},
{id:'s-ratatouille',kat:'Billigt & sundt',navn:'Ratatouille',foto:'fotos/retter/v4/s-ratatouille.jpg',tid:50,portioner:4,tags:['billig','sund','vegetar'],
 ing:['1 aubergine','2 squash','2 peberfrugter','2 løg','3 fed hvidløg','1 dåse hakkede tomater','3 spsk olivenolie','1 tsk tørret timian','1 tsk salt','1 knsp peber','3 dl ris'],
 trin:['Skær aubergine, squash, peberfrugter og løg i tern. Hak hvidløget.','Varm olien i en stor gryde. Steg auberginen 5 minutter.','Kom løg, peberfrugt og hvidløg i, og steg 5 minutter.','Kom squash, tomater, timian, salt og peber i.','Lad det simre under låg i 25 minutter. Rør en gang imellem.','Server med ris eller brød.']},
{id:'s-overnight',kat:'Billigt & sundt',navn:'Havregrød fra aftenen før med æble og kanel',foto:'fotos/retter/v4/s-overnight.jpg',tid:5,portioner:2,tags:['billig','sund','vegetar','hurtig','morgenmad'],
 ing:['100 g havregryn','2 dl mælk','2 dl naturel yoghurt','1 æble','1 tsk stødt kanel','1 spsk honning'],
 trin:['Rør havregryn, mælk, yoghurt, kanel og honning sammen i en skål eller 2 glas.','Riv æblet groft, og rør det i.','Sæt låg på, og stil det i køleskabet natten over.','Rør rundt om morgenen. Kom lidt mere mælk i, hvis den er for tyk.']},
{id:'s-torsk',kat:'Billigt & sundt',navn:'Ovnbagt torsk med kartofler og grøntsager',foto:'fotos/retter/v4/s-torsk.jpg',tid:45,portioner:4,tags:['sund','fisk'],
 ing:['600 g torskefilet','800 g kartofler','300 g gulerødder','1 porre','1 citron','3 spsk olivenolie','1 tsk salt','1 knsp peber','1 bundt persille'],
 trin:['Tænd ovnen på 200 grader.','Skær kartofler og gulerødder i både. Vend dem i 2 spsk olie, salt og peber på en bageplade.','Bag dem i 25 minutter.','Skær porren i skiver. Læg porre og torsk ovenpå grøntsagerne. Dryp med resten af olien, og drys med salt.','Bag 12–15 minutter, til fisken er hvid og falder fra hinanden.','Pres citron over, og drys med hakket persille.']},
{id:'s-linsesalat',kat:'Billigt & sundt',navn:'Linsesalat med feta',foto:'fotos/retter/v4/s-linsesalat.jpg',tid:30,portioner:4,tags:['billig','sund','vegetar'],
 ing:['250 g grønne eller brune linser','150 g feta eller salatost','250 g cherrytomater','1 agurk','1 rødløg','1 bundt persille','1 citron','4 spsk olivenolie','1 tsk salt'],
 trin:['Kog linserne i usaltet vand i ca. 20 minutter, til de er møre men hele. Skyl dem i koldt vand.','Halver tomaterne. Skær agurk i tern, og hak rødløg og persille.','Rør saft af citronen, olie og salt sammen til dressing.','Vend linser, grøntsager og dressing sammen.','Smuldr fetaen over.']},
{id:'s-byggotto',kat:'Billigt & sundt',navn:'Byggotto med svampe (perlebyg-risotto)',foto:'fotos/retter/v9/s-byggotto.jpg',tid:45,portioner:4,tags:['billig','sund','vegetar','dansk'],
 ing:['300 g perlebyg','250 g champignon','1 løg','2 fed hvidløg','1 l grøntsagsbouillon','50 g parmesan eller grana padano','1 spsk smør','2 spsk olivenolie','1 tsk salt','1 knsp peber'],
 trin:['Hak løg og hvidløg. Skær svampene i skiver.','Varm olien i en gryde. Steg svampene gyldne. Tag halvdelen op.','Kom løg og hvidløg i, og svits 2 minutter. Kom bygget i, og rør rundt et minut.','Hæld bouillon i lidt ad gangen, og lad det koge ved svag varme i 30–35 minutter, til bygget er mørt. Rør tit.','Rør smør, revet ost og de gemte svampe i.','Smag til med salt og peber.']},
{id:'s-hvidkaalssalat',kat:'Billigt & sundt',navn:'Hvidkålssalat med æble og gulerod',foto:'fotos/retter/v4/s-hvidkaalssalat.jpg',tid:15,portioner:4,tags:['billig','sund','vegetar','hurtig','dansk'],
 ing:['500 g hvidkål','2 gulerødder','1 æble','1 dl naturel yoghurt','2 spsk mayonnaise','1 spsk citronsaft','1 tsk sukker','1 tsk salt'],
 trin:['Snit kålen meget fint.','Riv gulerødder og æble groft.','Rør yoghurt, mayonnaise, citronsaft, sukker og salt sammen.','Vend kål, gulerødder og æble i dressingen.','Lad salaten trække 10 minutter. Server til kød, frikadeller eller i en pita.']},
{id:'sm-jordbaer',kat:'Smoothies',navn:'Smoothie med jordbær og banan',foto:'fotos/retter/v4/sm-jordbaer.jpg',tid:5,portioner:2,tags:['smoothie','sund','vegetar','hurtig'],
 ing:['200 g frosne jordbær','1 banan','2 dl naturel yoghurt','1 dl mælk'],
 trin:['Kom alt i en blender.','Blend i ca. 1 minut, til den er glat.','Kom lidt mere mælk i, hvis den er for tyk. Server med det samme.']},
{id:'sm-blaabaer',kat:'Smoothies',navn:'Blåbær-smoothie med havregryn',foto:'fotos/retter/v4/sm-blaabaer.jpg',tid:5,portioner:2,tags:['smoothie','sund','vegetar','hurtig','morgenmad'],
 ing:['150 g frosne blåbær','1 banan','30 g havregryn','2 dl mælk','1 dl naturel yoghurt'],
 trin:['Kom alt i en blender.','Blend i ca. 1 minut, til den er glat.','Server med det samme.']},
{id:'sm-groen',kat:'Smoothies',navn:'Grøn smoothie med spinat og æble',foto:'fotos/retter/v4/sm-groen.jpg',tid:5,portioner:2,tags:['smoothie','sund','vegetar','hurtig'],
 ing:['50 g frisk spinat','1 banan','1 æble','½ agurk','1 spsk citronsaft','2 dl vand eller æblejuice'],
 trin:['Skær æble og agurk i stykker. Fjern kernehuset fra æblet.','Kom alt i en blender.','Blend i 1–2 minutter, til den er helt glat. Server kold.']},
{id:'sm-mangolassi',kat:'Smoothies',navn:'Mango lassi',foto:'fotos/retter/v4/sm-mangolassi.jpg',tid:5,portioner:2,tags:['smoothie','vegetar','hurtig'],
 ing:['250 g frossen mango','3 dl naturel yoghurt','1 dl mælk','1 spsk sukker','1 knsp stødt kardemomme'],
 trin:['Kom alt i en blender.','Blend, til den er glat og cremet.','Smag til med lidt mere sukker, hvis mangoen er sur. Server kold.']},
{id:'sm-hindbaer',kat:'Smoothies',navn:'Hindbær-smoothie med vanilje',foto:'fotos/retter/v4/sm-hindbaer.jpg',tid:5,portioner:2,tags:['smoothie','sund','vegetar','hurtig'],
 ing:['200 g frosne hindbær','1 banan','2 dl vaniljeyoghurt','1 dl mælk'],
 trin:['Kom alt i en blender.','Blend i ca. 1 minut, til den er glat.','Server med det samme.']},
{id:'sm-peanut',kat:'Smoothies',navn:'Peanutbutter-smoothie med banan',foto:'fotos/retter/v4/sm-peanut.jpg',tid:5,portioner:2,tags:['smoothie','vegetar','hurtig','morgenmad'],
 ing:['2 bananer','2 spsk peanutbutter','30 g havregryn','3 dl mælk','4 isterninger'],
 trin:['Brug gerne bananer, der er frosset i skiver – så bliver den tyk og kold.','Kom alt i en blender.','Blend, til den er glat. Server med det samme.']},
{id:'sm-kakao',kat:'Smoothies',navn:'Kakao-smoothie med banan',foto:'fotos/retter/v4/sm-kakao.jpg',tid:5,portioner:2,tags:['smoothie','vegetar','hurtig'],
 ing:['2 frosne bananer','2 spsk kakaopulver','3 dl mælk','1 spsk honning'],
 trin:['Skær bananerne i skiver, og frys dem mindst 3 timer (eller natten over).','Kom alt i en blender.','Blend, til den er tyk og glat som en milkshake.']},
{id:'sm-tropisk',kat:'Smoothies',navn:'Tropisk smoothie med mango og ananas',foto:'fotos/retter/v4/sm-tropisk.jpg',tid:5,portioner:2,tags:['smoothie','sund','vegetar','hurtig'],
 ing:['150 g frossen mango','150 g ananas','1 banan','2 dl appelsinjuice','1 dl naturel yoghurt'],
 trin:['Kom alt i en blender.','Blend i ca. 1 minut, til den er glat.','Server kold.']},
{id:'sm-kiwi',kat:'Smoothies',navn:'Kiwi-smoothie med æble og spinat',foto:'fotos/retter/v4/sm-kiwi.jpg',tid:5,portioner:2,tags:['smoothie','sund','vegetar','hurtig'],
 ing:['3 kiwier','1 æble','1 banan','30 g frisk spinat','2 dl æblejuice'],
 trin:['Skræl kiwierne. Skær æblet i stykker, og fjern kernehuset.','Kom alt i en blender.','Blend, til den er glat. Server med det samme.']},
{id:'sm-skovbaer',kat:'Smoothies',navn:'Skovbær-smoothie med yoghurt',foto:'fotos/retter/v9/sm-skovbaer.jpg',tid:5,portioner:2,tags:['smoothie','sund','vegetar','hurtig'],
 ing:['200 g frosne blandede bær','1 banan','2 dl naturel yoghurt','1 dl mælk','1 spsk honning'],
 trin:['Kom alt i en blender.','Blend i ca. 1 minut, til den er glat.','Server med det samme.']},
{id:'sm-gulerod',kat:'Smoothies',navn:'Gulerod-appelsin-smoothie med ingefær',foto:'fotos/retter/v4/sm-gulerod.jpg',tid:5,portioner:2,tags:['smoothie','sund','vegetar','hurtig'],
 ing:['2 gulerødder','1 banan','3 dl appelsinjuice','5 g frisk ingefær','4 isterninger'],
 trin:['Skræl gulerødderne og skær dem i små stykker. Skræl ingefæren.','Kom alt i en blender.','Blend i 1–2 minutter, til den er helt glat. Server kold.']},
{id:'b-amerikanske',kat:'Bagning & kager',navn:'Amerikanske pandekager',foto:'fotos/retter/v4/b-amerikanske.jpg',tid:25,portioner:4,tags:['bagning','vegetar','morgenmad'],
 ing:['250 g hvedemel','2 tsk bagepulver','2 spsk sukker','1 knsp salt','2 æg','3 dl mælk','40 g smør'],
 trin:['Smelt smørret.','Bland mel, bagepulver, sukker og salt i en skål.','Pisk æg, mælk og smør sammen, og rør det i melet. Dejen skal være tyk og må gerne have små klumper.','Varm en pande ved middel varme med lidt smør.','Kom ca. 1 dl dej på panden pr. pandekage. Vend den, når der kommer bobler ovenpå.','Steg den 1–2 minutter mere. Server med sirup, bær eller syltetøj.']},
{id:'b-banan',kat:'Bagning & kager',navn:'Bananpandekager med havregryn',foto:'fotos/retter/v9/b-banan.jpg',tid:15,portioner:2,tags:['bagning','sund','vegetar','hurtig','billig','morgenmad'],
 ing:['2 modne bananer','2 æg','50 g havregryn','1 knsp stødt kanel','1 spsk smør'],
 trin:['Mos bananerne med en gaffel.','Rør æg, havregryn og kanel i.','Lad dejen hvile 5 minutter.','Varm smørret på en pande ved middel varme.','Kom små klatter dej på panden. Steg dem 2 minutter på hver side.','Server med bær eller yoghurt.']},
{id:'b-vafler',kat:'Bagning & kager',navn:'Vafler',foto:'fotos/retter/v4/b-vafler.jpg',tid:30,portioner:4,tags:['bagning','vegetar'],
 ing:['250 g hvedemel','2 tsk bagepulver','2 spsk sukker','1 tsk vaniljesukker','1 knsp salt','2 æg','4 dl mælk','100 g smør'],
 trin:['Smelt smørret.','Bland mel, bagepulver, sukker, vaniljesukker og salt.','Pisk æg og mælk i, og rør til sidst smørret i.','Lad dejen hvile 10 minutter.','Varm vaffeljernet, og smør det let.','Bag vaflerne gyldne. Server med flødeskum og syltetøj eller bær.']},
{id:'b-boller',kat:'Bagning & kager',navn:'Grove boller',foto:'fotos/retter/v4/b-boller.jpg',tid:90,portioner:16,tags:['bagning','vegetar','dansk','billig'],
 ing:['25 g frisk gær','5 dl lunkent vand','2 tsk salt','1 spsk sukker','2 spsk rapsolie','200 g groft hvedemel eller grahamsmel','500 g hvedemel'],
 trin:['Rør gæren ud i det lunkne vand.','Rør salt, sukker, olie og det grove mel i.','Ælt hvedemelet i lidt ad gangen, til dejen slipper skålen. Ælt den godt i 5 minutter.','Lad dejen hæve tildækket i 1 time.','Form 16 boller, og læg dem på en bageplade. Lad dem hæve 20 minutter. Tænd ovnen på 220 grader.','Pensl med vand, og bag dem 12–15 minutter, til de er gyldne.']},
{id:'b-bananbroed',kat:'Bagning & kager',navn:'Bananbrød',foto:'fotos/retter/v4/b-bananbroed.jpg',tid:75,portioner:10,tags:['bagning','vegetar','rester'],
 ing:['3 meget modne bananer','2 æg','100 g sukker','75 g smør','250 g hvedemel','2 tsk bagepulver','1 tsk stødt kanel','1 knsp salt'],
 trin:['Tænd ovnen på 180 grader. Smør en sandkageform.','Smelt smørret. Mos bananerne.','Pisk æg og sukker sammen. Rør bananer og smør i.','Bland mel, bagepulver, kanel og salt, og vend det i dejen.','Hæld dejen i formen.','Bag brødet ca. 50 minutter, til en kniv kommer ren ud. Lad det køle af i formen.']},
{id:'b-kanelsnegle',kat:'Bagning & kager',navn:'Kanelsnegle',foto:'fotos/retter/v9/b-kanelsnegle.jpg',tid:120,portioner:20,tags:['bagning','vegetar','dansk'],
 ing:['50 g frisk gær','2,5 dl lunken mælk','1 æg','50 g sukker','1 tsk salt','100 g blødt smør','500 g hvedemel','100 g blødt smør (fyld)','100 g brun farin','2 spsk stødt kanel'],
 trin:['Rør gæren ud i den lunkne mælk. Rør æg, sukker og salt i.','Ælt smør og mel i, til dejen er glat og slipper skålen. Lad den hæve tildækket i 1 time.','Rør smør, brun farin og kanel sammen til fyld.','Rul dejen ud til en firkant på ca. 30 x 50 cm. Smør fyldet på.','Rul dejen sammen fra den lange side, og skær den i 20 skiver.','Læg sneglene på en bageplade. Lad dem hæve 30 minutter. Tænd ovnen på 200 grader.','Bag dem 10–12 minutter, til de er gyldne.']},
{id:'b-muffins',kat:'Bagning & kager',navn:'Blåbærmuffins',foto:'fotos/retter/v4/b-muffins.jpg',tid:40,portioner:12,tags:['bagning','vegetar'],
 ing:['250 g hvedemel','2 tsk bagepulver','150 g sukker','1 knsp salt','2 æg','2 dl mælk','100 g smør','150 g blåbær (friske eller frosne)'],
 trin:['Tænd ovnen på 200 grader. Sæt 12 muffinforme i en muffinplade.','Smelt smørret.','Bland mel, bagepulver, sukker og salt.','Pisk æg, mælk og smør sammen, og rør det kort i melet.','Vend blåbærrene forsigtigt i.','Fordel dejen i formene, og bag 18–20 minutter, til de er gyldne.']},
{id:'b-brownies',kat:'Bagning & kager',navn:'Brownies',foto:'fotos/retter/v4/b-brownies.jpg',tid:45,portioner:16,tags:['bagning','vegetar'],
 ing:['200 g mørk chokolade','150 g smør','250 g sukker','3 æg','100 g hvedemel','2 spsk kakaopulver','1 knsp salt'],
 trin:['Tænd ovnen på 175 grader. Beklæd et lille fad eller en form (ca. 20 x 30 cm) med bagepapir.','Smelt chokolade og smør sammen ved svag varme.','Pisk æg og sukker sammen. Rør chokoladen i.','Vend mel, kakao og salt i.','Hæld dejen i formen.','Bag 20–25 minutter. Den skal være lidt blød i midten. Lad den køle af, og skær den i 16 stykker.']},
{id:'b-havregrynskugler',kat:'Bagning & kager',navn:'Havregrynskugler',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:20,portioner:20,tags:['bagning','vegetar','dansk','billig'],
 ing:['200 g havregryn','100 g blødt smør','100 g sukker','3 spsk kakaopulver','2 spsk kold kaffe eller vand','1 tsk vaniljesukker','50 g kokosmel'],
 trin:['Rør smør og sukker sammen.','Rør havregryn, kakao, vaniljesukker og kaffe i, til massen samler sig.','Form 20 små kugler.','Rul dem i kokosmel.','Stil dem i køleskabet i mindst 30 minutter.']},
{id:'b-gulerodskage',kat:'Bagning & kager',navn:'Gulerodskage med flødeostcreme',foto:'fotos/retter/v4/b-gulerodskage.jpg',tid:75,portioner:12,tags:['bagning','vegetar'],
 ing:['300 g gulerødder','3 æg','200 g sukker','1,5 dl rapsolie','250 g hvedemel','2 tsk bagepulver','2 tsk stødt kanel','1 knsp salt','200 g naturel flødeost','50 g blødt smør','100 g flormelis'],
 trin:['Tænd ovnen på 175 grader. Beklæd en form (ca. 20 x 30 cm) med bagepapir.','Riv gulerødderne fint.','Pisk æg og sukker luftigt. Rør olien i.','Vend mel, bagepulver, kanel, salt og gulerødder i.','Hæld dejen i formen, og bag ca. 40 minutter. Lad kagen køle helt af.','Rør flødeost, smør og flormelis sammen, og smør det på kagen.']},
{id:'b-pizzasnegle',kat:'Bagning & kager',navn:'Pizzasnegle',foto:'fotos/retter/v4/b-pizzasnegle.jpg',tid:90,portioner:20,tags:['bagning'],
 ing:['25 g frisk gær','2,5 dl lunkent vand','1 tsk salt','2 spsk olivenolie','450 g hvedemel','1,5 dl tomatpuré eller pizzasauce','150 g skinke i strimler','150 g revet mozzarella','1 tsk tørret oregano'],
 trin:['Rør gæren ud i vandet. Rør salt, olie og mel i, og ælt dejen glat. Lad den hæve 45 minutter.','Rul dejen ud til en firkant på ca. 30 x 40 cm.','Smør tomatsauce på, og drys med oregano, skinke og ost.','Rul dejen sammen fra den lange side, og skær den i 20 skiver.','Læg sneglene på en bageplade. Lad dem hæve 15 minutter. Tænd ovnen på 220 grader.','Bag dem 12–15 minutter, til de er gyldne.']},
{id:'b-scones',kat:'Bagning & kager',navn:'Scones',foto:'fotos/retter/v4/b-scones.jpg',tid:30,portioner:8,tags:['bagning','vegetar','hurtig','morgenmad'],
 ing:['300 g hvedemel','3 tsk bagepulver','1 spsk sukker','1 knsp salt','50 g koldt smør','2,5 dl mælk'],
 trin:['Tænd ovnen på 225 grader.','Bland mel, bagepulver, sukker og salt. Smuldr smørret i melet med fingrene.','Rør mælken i, og saml dejen hurtigt. Den må ikke æltes for meget.','Del dejen i 2, og form 2 runde kager. Læg dem på en bageplade, og skær hver kage i 4 stykker.','Bag dem 12–15 minutter, til de er gyldne.','Server lune med smør, ost eller marmelade.']},
{id:'b-cookies',kat:'Bagning & kager',navn:'Småkager med chokoladestykker',foto:'fotos/retter/v4/b-cookies.jpg',tid:30,portioner:20,tags:['bagning','vegetar'],
 ing:['125 g blødt smør','100 g brun farin','75 g sukker','1 æg','1 tsk vaniljesukker','225 g hvedemel','1 tsk natron','1 knsp salt','150 g mørk chokolade'],
 trin:['Tænd ovnen på 180 grader. Beklæd 2 bageplader med bagepapir.','Rør smør, brun farin og sukker sammen. Rør æg og vaniljesukker i.','Bland mel, natron og salt, og rør det i.','Hak chokoladen groft, og vend den i dejen.','Sæt 20 klatter dej på pladerne med god afstand.','Bag 10–12 minutter. De skal være lidt bløde i midten. Lad dem køle af på pladen.']},
{id:'b-klatkager',kat:'Bagning & kager',navn:'Klistret chokoladekage (kladdkaka)',foto:'fotos/retter/v4/b-klatkager.jpg',tid:35,portioner:10,tags:['bagning','vegetar','hurtig'],
 ing:['100 g smør','2 æg','250 g sukker','150 g hvedemel','4 spsk kakaopulver','1 tsk vaniljesukker','1 knsp salt'],
 trin:['Tænd ovnen på 175 grader. Smør en springform på ca. 22 cm.','Smelt smørret.','Rør æg og sukker sammen. Undgå at piske luft i.','Rør mel, kakao, vaniljesukker og salt i. Rør til sidst smørret i.','Hæld dejen i formen.','Bag kagen 15–20 minutter. Den skal være klistret i midten. Server med flødeskum eller is.']},
{id:'u-butterchicken',kat:'Unges favoritter',navn:'Smørkylling (butter chicken)',foto:'fotos/retter/v4/u-butterchicken.jpg',tid:45,portioner:4,tags:['ung favorit'],
 ing:['600 g kyllingebryst','1 dl naturel yoghurt','2 tsk garam masala','1 tsk gurkemeje','1 tsk stødt chili','1 løg','3 fed hvidløg','20 g frisk ingefær','1 dåse hakkede tomater','50 g smør','1 dl piskefløde','1 tsk salt','3 dl ris'],
 trin:['Skær kyllingen i tern. Vend den i yoghurt, 1 tsk garam masala, gurkemeje og chili. Lad den trække 15 minutter.','Kog risene efter pakken.','Smelt halvdelen af smørret i en gryde. Steg kyllingen gylden. Tag den op.','Hak løg, hvidløg og ingefær. Svits det i resten af smørret i 5 minutter.','Kom tomater og resten af garam masala i. Lad det simre 10 minutter, og blend sovsen glat.','Kom fløde og kylling i, og lad det simre 10 minutter, til kyllingen er gennemstegt. Smag til med salt.','Server med ris og naanbrød.']},
{id:'u-smash',kat:'Unges favoritter',navn:'Smashburger',foto:'fotos/retter/v9/u-smash.jpg',tid:25,portioner:4,tags:['ung favorit','hurtig'],
 ing:['500 g hakket oksekød','4 burgerboller','4 skiver cheddar','1 løg','2 tomater','4 salatblade','4 spsk burgerdressing eller mayonnaise','2 spsk ketchup','1 tsk salt','1 knsp peber'],
 trin:['Del kødet i 8 kugler. Skær løg og tomater i tynde skiver.','Rist bollerne på en tør pande.','Varm en tør pande eller jernpande meget godt op.','Læg 2–3 kugler på panden. Tryk dem helt flade med en stegespade. Drys med salt og peber.','Steg 2 minutter. Vend dem, læg en skive ost på, og steg 1 minut mere.','Byg burgeren: dressing, salat, 2 bøffer, løg, tomat og ketchup.']},
{id:'u-nuggets',kat:'Unges favoritter',navn:'Sprøde kyllingenuggets i ovn',foto:'fotos/retter/v9/u-nuggets.jpg',tid:35,portioner:4,tags:['ung favorit'],
 ing:['600 g kyllingebryst','2 æg','50 g hvedemel','100 g rasp','30 g parmesan eller grana padano','1 tsk paprika','1 tsk salt','2 spsk rapsolie','1 kg kartofler','1 dl remoulade'],
 trin:['Tænd ovnen på 220 grader. Beklæd en bageplade med bagepapir.','Skær kyllingen i stykker på ca. 3 cm.','Kom mel i én skål, pisket æg i en anden og rasp, revet ost, paprika og salt i en tredje.','Vend hvert stykke i mel, så æg og til sidst rasp.','Læg dem på pladen, og dryp med olie.','Bag 15–18 minutter, til de er gyldne og gennemstegte. Vend dem halvvejs. Server med dip og ovnkartofler.']},
{id:'u-nachos',kat:'Unges favoritter',navn:'Nachos med oksekød og ost',foto:'fotos/retter/v4/u-nachos.jpg',tid:30,portioner:4,tags:['ung favorit','mexicansk'],
 ing:['400 g hakket oksekød','1 pose tortillachips (ca. 200 g)','1 dåse kidneybønner','1 løg','1 pose tacokrydderi','200 g revet cheddar','2 tomater','1 avocado','2 dl creme fraiche 18 %','1 glas tomatsalsa'],
 trin:['Tænd ovnen på 200 grader.','Hak løget. Steg kød og løg brunt på en pande.','Rør tacokrydderi, 1 dl vand og bønnerne (uden vand) i. Lad det simre 5 minutter.','Læg chips i et stort ovnfast fad. Fordel kødet over, og drys med ost.','Bag 8–10 minutter, til osten er smeltet.','Top med tomat og avocado i tern, creme fraiche og salsa.']},
{id:'u-burrito',kat:'Unges favoritter',navn:'Burrito-skål med kylling',foto:'fotos/retter/v4/u-burrito.jpg',tid:35,portioner:4,tags:['ung favorit','mexicansk'],
 ing:['3 dl ris','500 g kyllingebryst','1 pose tacokrydderi','1 dåse sorte bønner','200 g frosne majs','2 tomater','1 avocado','1 lime','100 g revet cheddar','2 dl creme fraiche 18 %','2 spsk rapsolie'],
 trin:['Kog risene efter pakken.','Skær kyllingen i strimler. Steg den i olien, og rør tacokrydderi og 1 dl vand i. Steg, til kyllingen er gennemstegt.','Varm bønner og majs i en gryde.','Skær tomater og avocado i tern, og pres lime over.','Fordel ris i 4 skåle. Læg kylling, bønner, majs, tomat og avocado ovenpå.','Top med ost og creme fraiche.']},
{id:'u-poke',kat:'Unges favoritter',navn:'Poke-skål med laks',foto:'fotos/retter/v4/u-poke.jpg',tid:30,portioner:4,tags:['ung favorit','fisk'],
 ing:['3 dl sushiris eller grødris','400 g laksefilet (sushikvalitet) eller røget laks','4 spsk soja','1 spsk sesamolie','1 spsk riseddike','1 agurk','1 avocado','200 g frosne edamamebønner','2 gulerødder','1 spsk sesamfrø','4 spsk mayonnaise','1 tsk sriracha'],
 trin:['Kog risene efter pakken, og rør riseddike i. Lad dem køle af.','Skær laksen i tern. Vend den i soja og sesamolie. Stil den koldt.','Kog edamamebønnerne 3 minutter. Skyl dem i koldt vand.','Skær agurk og avocado i skiver, og riv gulerødderne.','Rør mayonnaise og sriracha sammen.','Fordel ris i 4 skåle. Læg laks og grøntsager ovenpå. Drys med sesamfrø og dryp med sriracha-mayo.']},
{id:'u-hotdog',kat:'Unges favoritter',navn:'Hotdogs med ristede løg',foto:'fotos/retter/v4/u-hotdog.jpg',tid:15,portioner:4,tags:['ung favorit','hurtig','dansk'],
 ing:['8 hotdogpølser','8 hotdogbrød','4 spsk ristede løg','4 spsk remoulade','4 spsk ketchup','4 spsk sennep','8 skiver syltede agurker'],
 trin:['Varm pølserne i vand, der lige akkurat simrer, i 5 minutter. Eller steg dem på en pande.','Varm brødene i ovnen ved 200 grader i 3 minutter.','Læg en pølse i hvert brød.','Kom ketchup, sennep og remoulade på.','Drys med ristede løg, og læg agurker på.']},
{id:'u-kebab',kat:'Unges favoritter',navn:'Kyllingekebab i pita med hvidløgsdressing',foto:'fotos/retter/v4/u-kebab.jpg',tid:30,portioner:4,tags:['ung favorit'],
 ing:['500 g kyllingebryst','2 tsk paprika','1 tsk stødt spidskommen','1 tsk salt','2 spsk rapsolie','8 pitabrød','2 dl naturel yoghurt','1 fed hvidløg','½ hovedsalat','2 tomater','½ agurk','1 rødløg'],
 trin:['Skær kyllingen i tynde strimler. Vend den i paprika, spidskommen, salt og olie.','Rør yoghurt med revet hvidløg og lidt salt til dressing.','Skær salat, tomat, agurk og rødløg.','Steg kyllingen på en varm pande i 6–8 minutter, til den er gennemstegt.','Rist pitabrødene.','Fyld pitabrødene med salat, kylling og dressing.']},
{id:'u-pariser',kat:'Unges favoritter',navn:'Parisertoast med skinke og ost',foto:'fotos/retter/v4/u-pariser.jpg',tid:15,portioner:4,tags:['ung favorit','hurtig','dansk'],
 ing:['8 skiver franskbrød eller toastbrød','4 skiver skinke','8 skiver ost','2 spsk smør','4 spsk ketchup'],
 trin:['Smør brødet tyndt på den ene side.','Læg 4 skiver med smørsiden ned. Læg ost, skinke og ost på. Læg de sidste 4 skiver på med smørsiden op.','Steg toasten på en pande ved middel varme i 3–4 minutter på hver side, til den er gylden og osten smeltet. Eller brug et toastjern.','Skær den over, og server med ketchup.']},
{id:'u-fajitas',kat:'Unges favoritter',navn:'Fajitas med kylling og peberfrugt',foto:'fotos/retter/v4/u-fajitas.jpg',tid:30,portioner:4,tags:['ung favorit','mexicansk','hurtig'],
 ing:['500 g kyllingebryst','3 peberfrugter','2 løg','2 tsk paprika','1 tsk stødt spidskommen','½ tsk stødt chili','1 tsk salt','1 lime','2 spsk rapsolie','8 tortillawraps','2 dl creme fraiche 18 %','1 glas tomatsalsa','100 g revet cheddar'],
 trin:['Skær kylling, peberfrugter og løg i strimler.','Vend kyllingen i paprika, spidskommen, chili og salt.','Varm olien på en stor pande. Steg kyllingen gennem i 6–8 minutter. Tag den op.','Steg peberfrugt og løg 5 minutter. Kom kyllingen tilbage, og pres lime over.','Varm tortillaerne på en tør pande.','Fyld dem med kylling og grønt, creme fraiche, salsa og ost.']},
{id:'u-sodkartofler',kat:'Unges favoritter',navn:'Søde kartofler som fritter i ovn',foto:'fotos/retter/v4/u-sodkartofler.jpg',tid:40,portioner:4,tags:['ung favorit','vegetar','sund'],
 ing:['1 kg søde kartofler','2 spsk majsstivelse','3 spsk rapsolie','1 tsk paprika','1 tsk salt','2 dl naturel yoghurt','1 fed hvidløg'],
 trin:['Tænd ovnen på 220 grader. Beklæd 2 bageplader med bagepapir.','Skær kartoflerne i stave på ca. 1 cm.','Vend dem i majsstivelse, olie, paprika og salt.','Fordel dem i ét lag på pladerne – de må ikke ligge oven på hinanden.','Bag 25–30 minutter, til de er sprøde. Vend dem halvvejs.','Rør yoghurt med revet hvidløg og server som dip.']},
{id:'f-roraeg',kat:'Få ting',navn:'Røræg',foto:'fotos/retter/v4/f-roraeg.jpg',tid:10,portioner:2,tags:['få ting','hurtig','vegetar','billig'],
 ing:['4 æg','1 spsk smør','1 knsp salt'],
 trin:['Slå æggene ud i en skål, og pisk dem let med en gaffel og lidt salt.','Smelt smørret på en pande ved svag varme.','Hæld æggene på. Rør langsomt med en spatel, så de stivner i bløde klumper.','Tag panden af varmen, mens æggene stadig er lidt blanke. Server på brød.']},
{id:'f-bananpandekager',kat:'Få ting',navn:'Pandekager af kun banan og æg',foto:'fotos/retter/v9/f-bananpandekager.jpg',tid:10,portioner:1,tags:['få ting','hurtig','vegetar','billig','sund'],
 ing:['1 moden banan','2 æg','1 tsk smør'],
 trin:['Mos bananen helt glat med en gaffel.','Pisk æggene i.','Smelt smørret på en pande ved middel-svag varme.','Kom små klatter dej på panden. Steg ca. 1 minut, til de kan vendes, og 1 minut på den anden side.','Vend dem forsigtigt – de er bløde.']},
{id:'f-smoerpasta',kat:'Få ting',navn:'Pasta med smør og ost',foto:'fotos/retter/v4/f-smoerpasta.jpg',tid:15,portioner:2,tags:['få ting','hurtig','vegetar','billig'],
 ing:['200 g pasta','2 spsk smør','50 g revet ost','1 knsp salt','1 knsp peber'],
 trin:['Kog pastaen i godt saltet vand efter pakken. Gem 1 dl af kogevandet.','Hæld vandet fra.','Kom smør, ost og lidt af kogevandet i gryden med pastaen.','Rør godt, til det bliver en blank sovs. Drys med peber.']},
{id:'f-tomatpasta',kat:'Få ting',navn:'Pasta med tomatsovs fra dåse',foto:'fotos/retter/v4/f-tomatpasta.jpg',tid:20,portioner:2,tags:['få ting','hurtig','vegetar','billig'],
 ing:['200 g pasta','1 dåse hakkede tomater','2 spsk olivenolie','1 tsk salt','1 knsp sukker'],
 trin:['Varm olien i en gryde. Hæld tomaterne i, og kom salt og sukker i.','Lad sovsen koge ved svag varme i 10 minutter.','Kog imens pastaen efter pakken.','Vend pastaen i sovsen. Har du ost, kan du drysse lidt over.']},
{id:'f-kartoffelmos',kat:'Få ting',navn:'Kartoffelmos',foto:'fotos/retter/v9/f-kartoffelmos.jpg',tid:30,portioner:2,tags:['få ting','vegetar','billig','dansk'],
 ing:['600 g kartofler','1,5 dl mælk','2 spsk smør','1 tsk salt'],
 trin:['Skræl kartoflerne, og skær dem i stykker.','Kog dem i let saltet vand i ca. 20 minutter, til de er helt møre.','Hæld vandet fra, og mos kartoflerne.','Varm mælken, og rør den i sammen med smørret. Smag til med salt.']},
{id:'f-ovnkartofler',kat:'Få ting',navn:'Ovnkartofler',foto:'fotos/retter/v4/f-ovnkartofler.jpg',tid:45,portioner:2,tags:['få ting','vegetar','billig','sund'],
 ing:['600 g kartofler','2 spsk olie','1 tsk salt'],
 trin:['Tænd ovnen på 220 grader.','Vask kartoflerne, og skær dem i både. Du behøver ikke skrælle dem.','Vend dem i olie og salt på en bageplade.','Bag dem i 30–35 minutter, til de er gyldne og sprøde. Vend dem halvvejs.']},
{id:'f-aegris',kat:'Få ting',navn:'Ris med æg og soja',foto:'fotos/retter/v4/f-aegris.jpg',tid:20,portioner:2,tags:['få ting','hurtig','billig','rester'],
 ing:['2 dl ris','3 æg','2 spsk soja','1 spsk olie'],
 trin:['Kog risene efter pakken – eller brug rester af kogte ris.','Varm olien på en pande. Pisk æggene, og rør dem til røræg.','Kom risene på panden, og steg dem varme sammen med æggene.','Rør sojaen i og server.']},
{id:'f-ostetoast',kat:'Få ting',navn:'Ostetoast',foto:'fotos/retter/v4/f-ostetoast.jpg',tid:10,portioner:1,tags:['få ting','hurtig','vegetar','billig'],
 ing:['2 skiver brød','2 skiver ost','1 spsk smør'],
 trin:['Smør brødet tyndt på den ene side.','Læg osten mellem skiverne med smørsiden udad.','Steg toasten på en pande ved middel varme i 2–3 minutter på hver side, til den er gylden og osten er smeltet.']},
{id:'f-osteomelet',kat:'Få ting',navn:'Omelet med ost',foto:'fotos/retter/v4/f-osteomelet.jpg',tid:10,portioner:1,tags:['få ting','hurtig','vegetar','billig'],
 ing:['3 æg','30 g revet ost','1 tsk smør','1 knsp salt'],
 trin:['Pisk æggene med salt.','Smelt smørret på en pande ved middel varme.','Hæld æggene på. Træk dem ind mod midten med en spatel, til de næsten er stivnet.','Drys osten over den ene halvdel. Fold omeletten sammen og server.']},
{id:'f-tomatsuppe',kat:'Få ting',navn:'Tomatsuppe af dåsetomater',foto:'fotos/retter/v4/f-tomatsuppe.jpg',tid:20,portioner:2,tags:['få ting','vegetar','billig','hurtig'],
 ing:['2 dåser hakkede tomater','1 løg','1 spsk olie','2 dl vand','1 tsk salt','1 tsk sukker'],
 trin:['Hak løget, og svits det i olien i en gryde, til det er blødt.','Kom tomater, vand, salt og sukker i.','Lad suppen koge i 10 minutter.','Blend den glat, hvis du har en blender. Server med brød.']},
{id:'f-bagtaeble',kat:'Få ting',navn:'Bagte æbler med kanel',foto:'fotos/retter/v4/f-bagtaeble.jpg',tid:30,portioner:2,tags:['få ting','vegetar','billig','dessert'],
 ing:['2 æbler','1 spsk sukker','1 tsk stødt kanel','1 spsk smør'],
 trin:['Tænd ovnen på 200 grader.','Skær æblerne i både, og fjern kernehuset.','Læg dem i et lille fad. Drys med sukker og kanel, og læg små klatter smør ovenpå.','Bag dem i ca. 20 minutter, til de er bløde. Gode med yoghurt eller is.']},
{id:'f-aegrugbroed',kat:'Få ting',navn:'Kogte æg på rugbrød',foto:'fotos/retter/v4/f-aegrugbroed.jpg',tid:15,portioner:2,tags:['få ting','hurtig','vegetar','billig','dansk'],
 ing:['4 æg','4 skiver rugbrød','1 spsk smør','1 knsp salt'],
 trin:['Kog vand i en gryde. Læg æggene forsigtigt i.','Kog dem i 8–9 minutter, så de er faste.','Køl dem af i koldt vand, og pil dem.','Smør rugbrødet, og læg skiver af æg ovenpå. Drys med salt og peber.']},
{id:'so-brun',kat:'Sovser',navn:'Brun sovs',foto:'fotos/retter/v4/so-brun.jpg',tid:15,portioner:4,tags:['sovs','dansk'],
 ing:['2 spsk smør','3 spsk hvedemel','5 dl bouillon eller stegesky med vand','1 dl piskefløde','1 tsk sovsekulør','1 tsk salt','1 knsp peber'],
 trin:['Smelt smørret i en gryde ved middel varme. Har du stegt kød, så brug fedtet fra panden.','Pisk melet i, og lad det bruse et minut, til det bliver lysebrunt. Det kaldes en opbagning.','Hæld bouillonen i lidt ad gangen, og pisk hele tiden, så der ikke kommer klumper.','Lad sovsen koge ved svag varme i 5 minutter, så den ikke smager af mel. Rør en gang imellem.','Rør fløden i, og giv sovsen farve med lidt kulør.','Smag til med salt og peber. Er den for tyk, så rør lidt mere væske i.']},
{id:'so-hvid',kat:'Sovser',navn:'Hvid sovs (opbagt sovs)',foto:'fotos/retter/v4/so-hvid.jpg',tid:15,portioner:4,tags:['sovs','dansk','vegetar'],
 ing:['2 spsk smør','3 spsk hvedemel','5 dl mælk','1 tsk salt','1 knsp peber','1 knsp revet muskatnød'],
 trin:['Smelt smørret i en gryde ved middel varme. Det må ikke blive brunt.','Pisk melet i, og lad det bruse et minut uden at tage farve.','Hæld den kolde mælk i lidt ad gangen, og pisk hele tiden.','Kog sovsen op under omrøring. Lad den simre i 5 minutter ved svag varme.','Smag til med salt, peber og muskatnød.']},
{id:'so-persille',kat:'Sovser',navn:'Persillesovs',foto:'fotos/retter/v4/so-persille.jpg',tid:15,portioner:4,tags:['sovs','dansk','vegetar'],
 ing:['2 spsk smør','3 spsk hvedemel','5 dl mælk','1 bundt persille','1 tsk salt','1 knsp peber'],
 trin:['Hak persillen fint.','Smelt smørret i en gryde. Pisk melet i, og lad det bruse et minut.','Hæld mælken i lidt ad gangen, og pisk hele tiden.','Lad sovsen simre i 5 minutter ved svag varme.','Rør persillen i lige før servering, så den bliver grøn og frisk.','Smag til med salt og peber. God til stegt flæsk og kartofler.']},
{id:'so-bearnaise',kat:'Sovser',navn:'Bearnaisesovs',foto:'fotos/retter/v4/so-bearnaise.jpg',tid:25,portioner:4,tags:['sovs','vegetar'],
 ing:['1 skalotteløg','1 dl hvidvinseddike','1 tsk tørret estragon','3 æggeblommer','200 g smør','1 knsp salt','1 knsp peber'],
 trin:['Hak skalotteløget fint. Kog det med eddike og estragon, til der kun er ca. 2 spsk væske tilbage. Si væsken fra, og lad den køle lidt af.','Smelt smørret i en lille gryde, og lad det køle lidt af. Det skal være lunt, ikke varmt.','Pisk æggeblommer og eddikesuppen i en skål over et vandbad, der kun lige simrer. Skålen må ikke røre vandet.','Pisk, til æggemassen er tyk og luftig.','Tag skålen af varmen. Pisk det lune smør i – først dråbe for dråbe, så i en tynd stråle.','Smag til med salt og peber. Server med det samme. Bliver sovsen for varm, kan den skille – se »Hjælp, det gik galt«.']},
{id:'so-champignon',kat:'Sovser',navn:'Flødesovs med champignon',foto:'fotos/retter/v4/so-champignon.jpg',tid:20,portioner:4,tags:['sovs','vegetar','hurtig'],
 ing:['250 g champignon','1 løg','1 spsk smør','2,5 dl madlavningsfløde','1 dl bouillon','1 tsk maizena','1 tsk salt','1 knsp peber'],
 trin:['Skær svampene i skiver, og hak løget.','Steg svampene i smør på en pande, til de er gyldne. Kom løget i, og steg 2 minutter.','Hæld fløde og bouillon i, og lad det koge op.','Rør maizena ud i 1 spsk koldt vand, og rør det i sovsen. Kog et minut, til sovsen bliver tyk.','Smag til med salt og peber. God til kylling, kød og pasta.']},
{id:'so-peber',kat:'Sovser',navn:'Pebersovs',foto:'fotos/retter/v4/so-peber.jpg',tid:15,portioner:4,tags:['sovs','hurtig'],
 ing:['1 spsk grønne peberkorn eller groft knust sort peber','1 spsk smør','1 skalotteløg','1 dl bouillon','2,5 dl piskefløde','1 tsk salt'],
 trin:['Hak skalotteløget fint. Knus peberkornene groft.','Smelt smørret i en lille gryde. Svits løg og peber et minut.','Hæld bouillonen i, og lad den koge ind til det halve.','Hæld fløden i, og lad sovsen koge ved svag varme i 5 minutter, til den er lidt tyk.','Smag til med salt. God til bøf og kartofler.']},
{id:'so-karry',kat:'Sovser',navn:'Karrysovs',foto:'fotos/retter/v4/so-karry.jpg',tid:15,portioner:4,tags:['sovs','dansk','vegetar'],
 ing:['2 spsk smør','1 løg','2 tsk karry','3 spsk hvedemel','5 dl bouillon','1 dl madlavningsfløde','1 tsk salt'],
 trin:['Hak løget fint.','Smelt smørret i en gryde. Svits løg og karry 2 minutter. Karryen skal steges, så den smager godt.','Pisk melet i, og lad det bruse et minut.','Hæld bouillonen i lidt ad gangen, og pisk hele tiden.','Lad sovsen simre i 5 minutter. Rør fløden i, og smag til med salt.']},
{id:'so-tomat',kat:'Sovser',navn:'Tomatsovs',foto:'fotos/retter/v9/so-tomat.jpg',tid:25,portioner:4,tags:['sovs','vegetar','billig'],
 ing:['1 løg','2 fed hvidløg','2 spsk olivenolie','2 dåser hakkede tomater','1 tsk tørret oregano','1 tsk sukker','1 tsk salt','1 knsp peber'],
 trin:['Hak løg og hvidløg fint.','Varm olien i en gryde. Svits løget blødt i 5 minutter uden at det tager farve. Kom hvidløget i det sidste minut.','Kom tomater, oregano, sukker og salt i.','Lad sovsen simre uden låg i 15 minutter, til den er lidt tyk. Rør en gang imellem.','Smag til med salt og peber. Blend den glat, hvis du vil.']},
{id:'d-farsbroed',kat:'Danske klassikere',navn:'Farsbrød med kartofler og brun sovs',foto:'fotos/retter/v4/d-farsbroed.jpg',tid:70,portioner:4,tags:['dansk'],
 ing:['700 g hakket svinekød','1 løg','1 æg','1 dl mælk','4 spsk rasp','1 kg kartofler','3 spsk smør','3 spsk hvedemel','4 dl vand','1 stk bouillonterning','1 tsk madkulør','1 tsk salt','1 knsp peber'],
 trin:['Tænd ovnen på 200 grader. Riv løget fint.','Rør kød og salt godt sammen. Rør løg, æg, rasp, mælk og peber i. Form farsen som et brød i et smurt fad.','Bag i ca. 50 minutter, til kødet er gennemstegt. Kog kartoflerne imens.','Smelt smørret, rør melet i, pisk vand, bouillon og skyen fra fadet i, og kog sovsen i 5 minutter. Kom kulør i.','Skær farsbrødet i skiver, og server.']},
{id:'d-medister',kat:'Danske klassikere',navn:'Medisterpølse med kartofler og gulerødder',foto:'fotos/retter/v4/d-medister.jpg',tid:40,portioner:4,tags:['dansk'],
 ing:['700 g medisterpølse','1 kg kartofler','5 gulerødder','2 spsk smør','1 bundt persille','1 glas sennep','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne i vand med salt i ca. 20 minutter.','Steg medisteren i smør på panden ved middel varme, ca. 10 minutter på hver side, til den er gennemstegt.','Skær gulerødderne i stave, og kog dem i 6–8 minutter.','Server det hele sammen med sennep.']},
{id:'d-labskovs',kat:'Danske klassikere',navn:'Labskovs med gulerødder',foto:'fotos/retter/v4/d-labskovs.jpg',tid:90,portioner:4,tags:['dansk'],
 ing:['600 g oksekød i tern','1 kg kartofler','3 gulerødder','2 løg','2 spsk smør','8 dl vand','2 stk bouillonterning','4 skiver rugbrød','1 glas rødbeder','1 tsk salt','1 knsp peber'],
 trin:['Hak løgene. Brun kød og løg i smør i en gryde.','Hæld vand og bouillon ved, og lad det simre under låg i ca. 50 minutter.','Skær kartofler og gulerødder i tern, og kom dem i.','Kog 20 minutter mere, til kartoflerne er møre. Smag til med salt og peber.','Server med rugbrød og rødbeder.']},
{id:'d-aebleflaesk',kat:'Danske klassikere',navn:'Æbleflæsk',foto:'fotos/retter/v4/d-aebleflaesk.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['400 g flæsk i skiver','5 æbler','2 løg','1 spsk sukker','1 tsk timian','1 knsp peber','8 skiver rugbrød'],
 trin:['Steg flæsket sprødt på panden, og tag det op.','Skær løg og æbler i både.','Steg løgene bløde i fedtet, og kom æbler, sukker og timian i.','Steg i 8–10 minutter, til æblerne er møre.','Vend flæsket i, smag til med peber, og spis det på rugbrød.']},
{id:'d-groenlangkaal',kat:'Julemad',navn:'Grønlangkål med hamburgerryg, medister og brunede kartofler',foto:'fotos/retter/v4/d-groenlangkaal.jpg',tid:75,portioner:4,tags:['dansk'],
 ing:['400 g grønkål','30 g smør','3 spsk hvedemel','5 dl mælk','1 tsk salt','1 tsk sukker','600 g hamburgerryg','400 g medisterpølse','1 kg små kartofler','80 g sukker','30 g smør'],
 trin:['Kog hamburgerryggen efter teksten på pakken, ca. 1 time. Steg medisteren på panden ca. 10 minutter på hver side, til den er gennemstegt.','Kog grønkålen i vand i 10 minutter. Klem vandet ud, og hak den.','Smelt 30 g smør, rør melet i, og pisk mælken i lidt ad gangen. Kog i 5 minutter. Rør kålen i, og smag til med salt og 1 tsk sukker.','Kog kartoflerne, og pil dem. Smelt 80 g sukker på en pande, kom smør i, og brun kartoflerne i det.','Server med skiver af kød og pølse.']},
{id:'d-hvidkaal',kat:'Danske klassikere',navn:'Frikadeller med stuvet hvidkål og kartofler',foto:'fotos/retter/v9/d-hvidkaal.jpg',tid:50,portioner:4,tags:['dansk'],
 ing:['500 g hakket svinekød','1 løg','1 æg','1 dl mælk','3 spsk hvedemel','1 tsk salt','600 g hvidkål','2 gulerødder','30 g smør','3 spsk hvedemel','4 dl mælk','1 knsp muskatnød','1 kg kartofler','1 bundt dild'],
 trin:['Riv løget. Rør kød og salt, og rør løg, æg, 3 spsk mel og 1 dl mælk i. Kog kartoflerne i ca. 20 minutter.','Form frikadeller, og steg dem i smør ca. 6 minutter på hver side, til de er gennemstegte.','Snit kål og gulerødder, og kog dem møre i ca. 10 minutter. Hæld vandet fra.','Smelt 30 g smør, rør resten af melet i, og pisk 4 dl mælk i. Kog i 5 minutter.','Vend kålen i, og smag til med salt og muskatnød. Server med kartofler og dild.']},
{id:'d-frikasse',kat:'Danske klassikere',navn:'Kyllingefrikassé',foto:'fotos/retter/v4/d-frikasse.jpg',tid:50,portioner:4,tags:['dansk'],
 ing:['600 g kyllingebryst','4 gulerødder','200 g champignon','200 g ærter','8 dl vand','1 stk bouillonterning','30 g smør','4 spsk hvedemel','1 dl mælk','1 kg kartofler','1 tsk salt','1 knsp peber'],
 trin:['Skær kyllingen i tern, og kog den i vand med bouillon i 12–15 minutter, til den er gennemkogt. Gem suppen.','Kog gulerødder i skiver med de sidste 8 minutter.','Smelt smørret, rør melet i, og pisk 6 dl af suppen og mælken i. Kog i 5 minutter.','Kom kylling, gulerødder, champignon og ærter i, og varm det igennem i 5 minutter.','Smag til, og server med kartofler eller ris.']},
{id:'d-fiskefilet',kat:'Danske klassikere',navn:'Fiskefilet med fritter og remoulade',foto:'fotos/retter/v4/d-fiskefilet.jpg',tid:40,portioner:4,tags:['dansk'],
 ing:['4 stk rødspættefilet','1 æg','1 dl rasp','1 tsk salt','1 knsp peber','3 spsk smør','600 g ovnfritter','1 stk citron','1 dl remoulade'],
 trin:['Bag fritterne i ovnen efter teksten på posen.','Pisk ægget. Vend fisken i æg og så i rasp med salt og peber.','Steg fisken i smør ca. 3 minutter på hver side, til den er gylden.','Server med fritter, citron og remoulade.']},
{id:'d-stjerneskud',kat:'Danske klassikere',navn:'Stjerneskud',foto:'fotos/retter/v4/d-stjerneskud.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['4 stk rødspættefilet','1 æg','1 dl rasp','3 spsk smør','4 skiver franskbrød','200 g rejer','1 dl mayonnaise','1 stk citron','1 stk agurk'],
 trin:['Vend fisken i pisket æg og rasp.','Steg den i smør ca. 3 minutter på hver side.','Rist brødet på panden.','Læg fisken på brødet, og kom mayonnaise, rejer og agurk på.','Server med citron.']},
{id:'d-koldskaal',kat:'Kage & dessert',navn:'Koldskål med kammerjunkere',foto:'fotos/retter/v4/d-koldskaal.jpg',tid:10,portioner:4,tags:['dansk','hurtig','vegetar'],
 ing:['1 l kærnemælk','5 dl yoghurt naturel','2 spsk sukker','1 tsk vaniljesukker','1 stk citron','200 g kammerjunkere'],
 trin:['Pisk yoghurt, sukker og vaniljesukker sammen.','Rør kærnemælken i, og smag til med citronsaft.','Sæt den koldt, til den skal spises.','Server med kammerjunkere.']},
{id:'d-roedgroed',kat:'Kage & dessert',navn:'Rødgrød med fløde',foto:'fotos/retter/v4/d-roedgroed.jpg',tid:25,portioner:4,tags:['dansk','vegetar'],
 ing:['800 g frosne bær','2 dl vand','100 g sukker','3 spsk kartoffelmel','2 dl fløde'],
 trin:['Kog bær, vand og sukker i 5–8 minutter.','Rør kartoffelmelet ud i lidt koldt vand.','Tag gryden af varmen, og rør kartoffelmelet i. Den må ikke koge bagefter.','Køl grøden af, og server med fløde.']},
{id:'d-aeblekage',kat:'Kage & dessert',navn:'Æblekage i form',foto:'fotos/retter/v4/d-aeblekage.jpg',tid:55,portioner:4,tags:['dansk','vegetar'],
 ing:['5 æbler','150 g smør','150 g sukker','3 æg','150 g hvedemel','1 tsk bagepulver','1 tsk kanel'],
 trin:['Tænd ovnen på 180 grader. Smør en form.','Pisk blødt smør og sukker, og pisk æggene i ét ad gangen.','Rør mel og bagepulver i, og fordel dejen i formen.','Læg æblebåde på, og drys med kanel.','Bag i ca. 40 minutter. Stik i kagen – pinden skal være ren.']},
{id:'d-gullasch',kat:'Supper',navn:'Gullaschsuppe',foto:'fotos/retter/v4/d-gullasch.jpg',tid:90,portioner:4,tags:['dansk'],
 ing:['500 g oksekød i tern','2 løg','2 fed hvidløg','3 spsk tomatpuré','1 spsk paprika','3 gulerødder','600 g kartofler','1,2 l vand','2 stk bouillonterning','1 spsk olie','1 tsk salt'],
 trin:['Brun kødet i olie. Kom hakket løg og hvidløg i.','Rør paprika og tomatpuré i, og hæld vand og bouillon ved.','Lad suppen simre under låg i ca. 50 minutter.','Kom kartofler og gulerødder i tern i, og kog 20 minutter mere.','Smag til med salt, og server med brød.']},
{id:'d-kartoffelsuppe',kat:'Supper',navn:'Kartoffelsuppe med gulerødder',foto:'fotos/retter/v4/d-kartoffelsuppe.jpg',tid:40,portioner:4,tags:['dansk','vegetar'],
 ing:['800 g kartofler','3 gulerødder','1 løg','2 spsk smør','1 l vand','2 stk grøntsagsbouillon','1 tsk merian','1 tsk salt','1 knsp peber'],
 trin:['Hak løget, og svits det i smør.','Kom kartofler og gulerødder i tern i.','Hæld vand og bouillon ved, og kog i 20 minutter.','Mos lidt af kartoflerne i gryden, så suppen bliver tykkere.','Smag til med merian, salt og peber.']},
{id:'d-hoensesalat',kat:'Danske klassikere',navn:'Hønsesalat på rugbrød med bacon',foto:'fotos/retter/v4/d-hoensesalat.jpg',tid:25,portioner:4,tags:['dansk','hurtig','rester'],
 ing:['300 g kogt kylling','1 dl mayonnaise','1 dl creme fraiche','100 g champignon','100 g bacon','1 tsk karry','1 tsk salt','8 skiver rugbrød'],
 trin:['Skær kyllingen i små tern, og champignonerne i skiver.','Rør mayonnaise, creme fraiche og karry sammen.','Vend kylling og champignon i, og smag til med salt.','Steg baconen sprød.','Læg salaten på rugbrød med bacon på toppen.']},
{id:'d-aeggesalat',kat:'Danske klassikere',navn:'Æggesalat',foto:'fotos/retter/v4/d-aeggesalat.jpg',tid:20,portioner:4,tags:['dansk','hurtig','vegetar'],
 ing:['6 æg','1 dl mayonnaise','1 dl yoghurt naturel','1 tsk karry','1 bundt purløg','1 tsk salt','8 skiver rugbrød'],
 trin:['Kog æggene i 9–10 minutter, og køl dem af i koldt vand.','Rør mayonnaise, yoghurt, karry og salt sammen.','Hak æggene groft, og vend dem i.','Drys med purløg, og server på rugbrød.']},
{id:'d-makrelmad',kat:'Danske klassikere',navn:'Rugbrød med makrel i tomat',foto:'fotos/retter/v4/d-makrelmad.jpg',tid:5,portioner:4,tags:['dansk','hurtig'],
 ing:['2 dåser makrel i tomat','8 skiver rugbrød','4 spsk mayonnaise','1 stk citron'],
 trin:['Læg makrellen på rugbrødet.','Kom mayonnaise på toppen.','Server med citron.']},
{id:'d-kartoffelmad',kat:'Danske klassikere',navn:'Kartoffelmad',foto:'fotos/retter/v4/d-kartoffelmad.jpg',tid:10,portioner:4,tags:['dansk','hurtig','vegetar','rester'],
 ing:['6 kogte kartofler','8 skiver rugbrød','4 spsk mayonnaise','1 bundt purløg','1 tsk salt','1 knsp peber'],
 trin:['Skær de kolde kartofler i skiver.','Læg dem på rugbrødet, og drys med salt og peber.','Kom mayonnaise og purløg på toppen.']},
{id:'d-fyldtpeber',kat:'Danske klassikere',navn:'Fyldte peberfrugter med kød og ris',foto:'fotos/retter/v4/d-fyldtpeber.jpg',tid:60,portioner:4,tags:[],
 ing:['4 stk peberfrugt','400 g hakket oksekød','1 løg','1 dl ris','1 dåse hakkede tomater','2 dl vand','1 tsk paprika','1 tsk salt','1 spsk olie'],
 trin:['Tænd ovnen på 200 grader. Kog risene.','Svits hakket løg og kød i olie, til kødet er gennemstegt.','Rør ris, paprika og salt i.','Skær toppen af peberfrugterne, tag kernerne ud, og kom fyldet i.','Stil dem i et fad med tomater og vand, og bag i ca. 35 minutter.']},
{id:'d-koteletmos',kat:'Danske klassikere',navn:'Kotelet med kartoffelmos og sovs',foto:'fotos/retter/v9/d-koteletmos.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['4 stk svinekoteletter','1 kg kartofler','1,5 dl mælk','30 g smør','3 spsk hvedemel','4 dl vand','1 stk bouillonterning','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne møre, ca. 20 minutter.','Krydr koteletterne, og steg dem ca. 4 minutter på hver side, til de er gennemstegte. Tag dem op.','Rør melet i fedtet, pisk vand og bouillon i, og kog sovsen i 5 minutter. Læg koteletterne i sovsen.','Mos kartoflerne med smør og varm mælk, og smag til.','Server sammen.']},
{id:'d-toastaeg',kat:'Æg & hurtigt',navn:'Toast med skinke, ost og spejlæg',foto:'fotos/retter/v4/d-toastaeg.jpg',tid:15,portioner:4,tags:['hurtig'],
 ing:['8 skiver toastbrød','8 skiver skinke','8 skiver ost','8 æg','2 spsk smør','1 knsp peber'],
 trin:['Rist brødet.','Læg skinke og ost på.','Steg spejlæg i smør.','Læg spejlæggene på brødet, og drys med peber.']},
{id:'w-ingefaersvin',kat:'Wok',navn:'Svinekød med ingefær og peberfrugt',foto:'fotos/retter/v4/w-ingefaersvin.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['400 g svinekød i strimler','2 stk peberfrugt','1 løg','2 spsk revet ingefær','2 fed hvidløg','3 spsk soja','1 tsk sukker','2 spsk olie','3 dl ris'],
 trin:['Kog risene.','Steg kødet i olie i en meget varm wok i 4–5 minutter, til det er gennemstegt. Tag det op.','Steg løg, peberfrugt, hvidløg og ingefær i 3 minutter.','Kom kødet i igen med soja og sukker, og steg 1 minut.','Server med ris.']},
{id:'w-groentris',kat:'Wok',navn:'Stegte ris med grøntsager',foto:'fotos/retter/v9/w-groentris.jpg',tid:25,portioner:4,tags:['hurtig','vegetar','rester'],
 ing:['600 g kogte ris','2 gulerødder','200 g ærter','1 løg','2 æg','2 fed hvidløg','3 spsk soja','2 spsk olie'],
 trin:['Hak løg og gulerod fint.','Steg dem med hvidløg i olie i 3–4 minutter.','Skub det til siden, og rør æggene til røræg.','Kom kolde ris og ærter i, og steg ved høj varme i 4 minutter.','Smag til med soja.']},
{id:'w-peanutkylling',kat:'Wok',navn:'Kylling i wok med peanuts',foto:'fotos/retter/v4/w-peanutkylling.jpg',tid:30,portioner:4,tags:['hurtig'],
 ing:['500 g kyllingebryst','100 g peanuts','1 løg','1 stk peberfrugt','2 fed hvidløg','3 spsk soja','1 tsk sukker','1 knsp chiliflager','2 spsk olie','3 dl ris'],
 trin:['Kog risene.','Steg kylling i tern i olie i 6–7 minutter, til den er gennemstegt.','Kom løg, peberfrugt, hvidløg og chili i, og steg 3 minutter.','Rør soja, sukker og peanuts i, og steg 1 minut.','Server med ris.']},
{id:'w-rejeris',kat:'Wok',navn:'Stegte ris med rejer',foto:'fotos/retter/v4/w-rejeris.jpg',tid:20,portioner:4,tags:['hurtig','rester'],
 ing:['600 g kogte ris','200 g rejer','2 æg','1 bundt forårsløg','2 fed hvidløg','3 spsk soja','2 spsk olie'],
 trin:['Steg hvidløg og forårsløg i olie i 1 minut.','Skub det til siden, og rør æggene til røræg.','Kom kolde ris i, og steg ved høj varme i 4 minutter.','Vend rejer og soja i, og varm det igennem i 2 minutter.']},
{id:'w-mongolsk',kat:'Wok',navn:'Mongolsk oksekød med løg',foto:'fotos/retter/v4/w-mongolsk.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['500 g oksekød i strimler','2 spsk majsstivelse','2 løg','1 bundt forårsløg','3 fed hvidløg','4 spsk soja','2 spsk brun farin','3 spsk olie','3 dl ris'],
 trin:['Kog risene. Vend kødet i majsstivelse.','Steg kødet i olie i en meget varm wok i 3–4 minutter. Tag det op.','Steg løg i skiver med hvidløg i 3 minutter.','Rør soja, farin og 0,5 dl vand i, og lad det koge op.','Vend kød og forårsløg i, og server med ris.']},
{id:'w-sesam',kat:'Wok',navn:'Sesamkylling med broccoli',foto:'fotos/retter/v4/w-sesam.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst','4 spsk majsstivelse','300 g broccoli','2 fed hvidløg','4 spsk soja','3 spsk honning','2 spsk sesamfrø','4 spsk olie','3 dl ris'],
 trin:['Kog risene. Damp eller kog broccolien i 4 minutter.','Vend kylling i tern i majsstivelse.','Steg kyllingen sprød i olie i 7–8 minutter, til den er gennemstegt.','Rør hvidløg, soja og honning i, og lad det koge 1 minut.','Drys med sesam, og server med broccoli og ris.']},
{id:'w-loegokse',kat:'Wok',navn:'Oksekød med ingefær og løg',foto:'fotos/retter/v4/w-loegokse.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['500 g oksekød i strimler','2 løg','1 bundt forårsløg','2 spsk revet ingefær','3 spsk soja','1 spsk østerssauce','2 spsk olie','3 dl ris'],
 trin:['Kog risene.','Steg kødet i olie ved høj varme i 3 minutter. Tag det op.','Steg løg og ingefær i 3 minutter.','Kom kød, forårsløg, soja og østerssauce i, og vend det i 1 minut.','Server med ris.']},
{id:'w-padseew',kat:'Wok',navn:'Pad see ew (thai-nudler med soja)',foto:'fotos/retter/v4/w-padseew.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['250 g brede risnudler','300 g svinekød i strimler','200 g broccoli','2 æg','2 fed hvidløg','4 spsk soja','1 spsk østerssauce','1 spsk sukker','3 spsk olie'],
 trin:['Læg nudlerne i blød efter pakken.','Steg kød og hvidløg i olie i 4–5 minutter, til kødet er gennemstegt.','Kom broccoli i, og steg 3 minutter.','Skub det til siden, og rør æggene til røræg.','Kom nudler, soja, østerssauce og sukker i, og steg 2 minutter.']},
{id:'w-yakisoba',kat:'Wok',navn:'Yakisoba med kål og svinekød',foto:'fotos/retter/v4/w-yakisoba.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['300 g ægnudler','300 g svinekød i strimler','300 g hvidkål','1 løg','3 spsk soja','2 spsk engelsk sauce','1 spsk ketchup','1 tsk sukker','2 spsk olie'],
 trin:['Kog nudlerne, og hæld vandet fra.','Steg kødet i olie i 4–5 minutter, til det er gennemstegt.','Kom løg og kål i strimler i, og steg 3–4 minutter.','Rør soja, engelsk sauce, ketchup og sukker sammen.','Vend nudler og sauce i, og steg 2 minutter.']},
{id:'w-orange',kat:'Wok',navn:'Appelsinkylling med ris',foto:'fotos/retter/v4/w-orange.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst','4 spsk majsstivelse','2 stk appelsin','3 spsk soja','2 spsk sukker','1 spsk eddike','2 fed hvidløg','4 spsk olie','3 dl ris'],
 trin:['Kog risene. Pres saften af appelsinerne.','Vend kylling i tern i majsstivelse.','Steg kyllingen i olie i 7–8 minutter, til den er gennemstegt. Tag den op.','Kog appelsinsaft, soja, sukker, eddike og hvidløg i 4 minutter, til det tykner.','Vend kyllingen i, og server med ris.']},
{id:'w-boenner',kat:'Wok',navn:'Grønne bønner med hakket svinekød',foto:'fotos/retter/v9/w-boenner.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['500 g grønne bønner','300 g hakket svinekød','3 fed hvidløg','1 spsk revet ingefær','3 spsk soja','1 tsk sukker','1 knsp chiliflager','2 spsk olie','3 dl ris'],
 trin:['Kog risene.','Steg bønnerne i olie ved høj varme i 6–7 minutter. Tag dem op.','Steg kød, hvidløg, ingefær og chili i 5 minutter, til kødet er gennemstegt.','Kom bønner, soja og sukker i, og steg 2 minutter.','Server med ris.']},
{id:'w-ananas',kat:'Wok',navn:'Stegte ris med ananas',foto:'fotos/retter/v4/w-ananas.jpg',tid:25,portioner:4,tags:['hurtig','rester'],
 ing:['600 g kogte ris','1 dåse ananas','150 g skinke','2 gulerødder','100 g ærter','2 æg','1 tsk karry','3 spsk soja','2 spsk olie'],
 trin:['Skær skinke, gulerod og ananas i små tern.','Steg gulerod i olie i 3 minutter. Rør æggene i, og lad dem sætte sig.','Kom ris, karry, skinke og ærter i, og steg ved høj varme i 4 minutter.','Vend ananas og soja i, og varm det igennem.']},
{id:'k-and-i-roed-karry',kat:'Kød & fars',navn:'And i rød karry',foto:'fotos/retter/v7/k-and-i-roed-karry.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/And_i_r%C3%B8d_karry',
 ing:['2 andebryster','4 spsk rød karry','2 fed finthakket hvidløg','1 tsk hakket citrongræs','1 løg i strimler','salt','peber','2 spsk Brun farin','2 dåse kokosmælk','2 spsk tomatpure','2 dl ærter','Nudler eller Ris'],
 trin:['Skær andebrysterne i smalle stykker med fedtsiden bevaret.','Kom dem i en wok og lad fedtet smelte af. Det tager 5 minutter.','Tag kødet op.','Rist så karryen, hvidløg, citrongræs og løg heri.','Kom kødet tilbage i wokken. Kom kokosmælk og tomatpure i.','Lad det småkoge i 15 minutter, tilsæt så ærterne og lad dem koge møre 1-4 minutter.']},
{id:'k-asiatisk-salat-med-foraarsloeg',kat:'Grønt & vegetar',navn:'Asiatisk salat med forårsløg',foto:'fotos/retter/v7/k-asiatisk-salat-med-foraarsloeg.jpg',tid:20,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Asiatisk_salat_med_for%C3%A5rsl%C3%B8g',
 ing:['2 modne avocadoer (Kan undværes)','1 bundt forårsløg','1 dåse vandkastanjer','1 dåse majs','1 bundt koriander','2 røde paprika','limesaft'],
 trin:['Del avocadoerne og pil stenen ud. Løft avocadokødet ud med en ske og skær det i mindre stykker. Læg det i en skål med limesaft, hvor du vender det godt og lader det stå og trække.','Imens hakkes forårsløg og kommes i en stor skål.','Rød paprika fjernes kernen og hakkes fint','Vandkastanjer hakkes fint','Avocadoerne kommes derefter op i skålen sammen med majs og det hele blandes godt.']},
{id:'k-ayam-percik',kat:'Kød & fars',navn:'Ayam Percik',foto:'fotos/retter/v7/k-ayam-percik.jpg',tid:40,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Ayam_Percik',
 ing:['1 kylling delt i kvarte (ca. 1200 g)','16 skalotteløg','4 cm ingefær','4 cm Galangarod (Kan du ikke få det brug ekstra ingefær i stedet)','8 fed hvidløg','1 spsk chili flager','2 tsk Gurkemeje','1,5 tsk spidskommen','1,5 tsk stødt koriander','1,5 tsk stødt fennikel','0,5 tsk bukkehorn','5 stilke citrongræs (kun det hvide)','8 macadamia nødder','1 tsk salt','1 spsk sukker','0,75 dl olie','3 kryddernelliker','2 grønne kardemommme bælge','2 spsk tamarind','2 dåse kokusmælk','1 spsk sukker','salat, ris, naanbrød'],
 trin:['Put ingredienserne for krydderpastaen i en blender og blend til det er en blød masse','I en pande under medium varme rist pastaen i 10 min. Bliver det for tørt adder olie. Pas på med ikke at brænde pastaen, så skal der skrues ned for varmen.','Tilsæt tamarind, kokusmælk, vand, sukker og salt.','Skru op for varmen til det er i kog','Skru ned og lad det simre i 15 min. Rør rundt en gang i mellem.','Smag sovsen til og lad den afkøle','Hæld marinaden over kyllingen og lad den marinere i køleskabet i 2 (to!) dage','Tag kyllingen ud af køleskabet en halv time inden den skal i ovnen','Tænd for ovnen på 220 grader','Put kyllingen på noget bagepapir','Steges i ovnen i 45-60 min.','Smør kyllingen og vend den hver kvarter med saucen','Hæld resten af saucen i en kasserolle og bring saucen i kog','Når kyllingen er ved at være færdig, grilles den i 6-8 min øverst i ovnen. Kik godt efter. Når den ser tilpas grillet ud tages den ud.','Lad kyllingen hvile i 5 min','Serveres med med saucen over Kokosris']},
{id:'k-baconrisotto',kat:'Ris, korn & grød',navn:'Baconrisotto',foto:'fotos/retter/v7/k-baconrisotto.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Baconrisotto',
 ing:['1 spsk olivenolie','2 løg','200 g bacontern','Salt og Peber','300 g risottoris','2 dl hvidvin','9 dl hønsebouillon','250 g champignon','70 g smør','120 g parmesanost'],
 trin:['Løg hakkes fint.','Champignon hakkes lidt grovere','Bacontern steges i en pande. Det skal være sprøde men ikke overstegte.','Løgene svitses ved middel varme. Efter 5 min puttes de hakkede champignon i, og blandingen får yderligere 5 min.','Risottirisene tilsættes sammen med hvidvinen.','Når hvidvinen er kogt ind, tilsættes bouillionen lidt af gangen under omrøring og den stegte bacon puttes i i begyndelsen. Røres konstant og risen begynder at stege, og bliver efter 2-3 minutter nærmest gennemsigtig.','Når bouillion er kogt ind, tilsættes endnu lidt bouillon og dette forsættes indtil der ikke er mere bouillon. Lad hver portion bouillon blive absorberet før du tilsættes den næste. Det tager ca. 20-25 min. Smag efter om risen bliver blød, ellers tilsættes der bare mere væske. Risen skal til sidst være al dente. Blød uden på og med bid inden i. Skal lige netop sidde lidt fast i tænderne.','Smages til med salt og peber','Herefter tages risen af varmen og smør og parmesan blandes i.','Risottoen skal hvile 2 minutter før servering']},
{id:'k-cevapcici',kat:'Kød & fars',navn:'Cevapcici',foto:'fotos/retter/v7/k-cevapcici.jpg',tid:null,portioner:6,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Cevapcici',
 ing:['1000 g hakket oksekød gerne med høj fedtprocent','500 g lammefars','3 æggehvider','2 løg','4 fed hvidløg','1 spsk edelsüss paprika','2 knsp cayennepeber','1 spsk røget paprika','1 spsk tørret oregano','olie','1 tsk salt','2 tsk sort peber'],
 trin:['Bland okse- og lammefarsen i en skål. Pil løgene, hak dem fint og bland dem i kødet sammen med knust hvidløg, hakket persille, salt, friskkværnet peber og mel.','Skil æggehviderne fra blommerne. Blommerne skal ikke bruges her.','Ælt farsen godt sammen med æggehviden og krydderierne og form dem til små, fingerkorte pølser.','Pensl pølserne godt med olie, læg dem på grillristen over bradepanden og sæt dem under grillen med - ca. 10 cm afstand - eller ved 250-300 grader i alm. ovn 8 - 10 min.','Vend pølserne når halvdelen af stegetiden er gået og pensl dem igen.','Serveres med salat, brød og evt. pommes frites.']},
{id:'k-citronfromage',kat:'Kage & dessert',navn:'Citronfromage',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:null,portioner:4,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Citronfromage',
 ing:['2,5 dl piskefløde','5 blade husblas','2 citroner','150 g sukker','4 æg'],
 trin:['Husblasbladene lægges i blød i koldt vand i 10 min.','Riv citronskallen med et rivejern','Citronsaften presses ud i et glas (ca. 1½ dl) (Nogen vil have en surere kraftigere fromage. Det kan justeres ved at bruge mere citron og skrue lidt ned for sukkermængden, og tilsvarende for en mindre sur)','Del æggeblommerne fra hviderne','Æggeblommerne piskes med sukkeret','Husblassen tages op af skålen. Det vand, der sidder på, skal blive. Puttes i et vandbad der sættes i en gryde, der opvarmes, så husbladsen bliver flyderne.','Imens piskes æggehviderne i en skål. Man kan tilsætte et par korn salt og 1-2 dråber citronsaft, der binder fedt og gør det nemmere at piske. Bør piskes på lav hastighed med røremaskinen (Tager lidt tid)','Ligeledes fløden der kun lige netop skal blive til skum.','Den flydende husblas hældes i æggeblomme/sukkerblandingen.','Citronsaft og citronskal samt æggehvide blandes i','Flødeskummet vendes i (ikke piskes) så det bliver let og luftigt','Portionsanrettes i små skåle eller glas og stilles i køleskabet med film over i mindst to timer før de serveres (Ellers er den for flydende).']},
{id:'k-droemmekage',kat:'Kage & dessert',navn:'Drømmekage',foto:'fotos/retter/v7/k-droemmekage.jpg',tid:null,portioner:null,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Dr%C3%B8mmekage',
 ing:['50 g margarine','300 g mel','3 tsk bagepulver','1 tsk vanillepulver','3 æg','250 g sukker','2 dl vand','125 g margarine','0,5 dl vand','100 g kokosmel','250 g mørk farin'],
 trin:['Rør æg og sukker sammen.','Smelt margarinen og tilsæt den.','Sigt mel, bagepulver og vanillepulver, tilsæt vand løbende.','Dejen bages i ovnen i 20 minutter ved 200°C. Ikke varmluft!','Kokosmassens ingredienser smeltes sammen i en gryde.','Det smøres ud på kagen og skal trække i 5-10 minutter.']},
{id:'k-enchiladas-pulled-pork',kat:'Mexicansk & street food',navn:'Enchiladas med trævlet svinekød',foto:'fotos/retter/v7/k-enchiladas-pulled-pork.jpg',tid:120,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Enchiladas_Pulled_Pork',
 ing:['4 tortillias','1 tsk chili flager','1 tsk salt','0,5 tsk tørret oregano','0,5 l Pulled pork','0,5 l revet ost','200 g røde kidney bønner','500 ml Tomatsalsa (2 portioner)','2 spsk oliven olie'],
 trin:['Opvarm ovnen til 180 grader.','Hæld oliven olie op i en stor pande. Tilsæt pulled pork og steg ved medium varme indtil bunden er godt stegt. (ca 2 min). Rør ikke rundt (Det kommer i ovnen så det hele skal nok blive varmt)','Tilsæt majs, bønner, 125 ml salsa sovs og 125 ml ost i en skål.','Spred 125 ml salsa sauce ud i bunden af et stegefad.','Fordel blandingen i skålen i tortillaerne. Rul dem sammen og placer dem i stegefadet.','Hæld resten af salsa sucen ud over tortillaerne og steg i 10 min.','Hæld resten af osten ud over og steg dem i yderligere 15 min. til osten er gylden og bobler.','Lad dem stå i 3 min inden servering.']},
{id:'k-general-tso-s-kylling',kat:'Wok',navn:'General Tso\'s kylling',foto:'fotos/retter/v7/k-general-tso-s-kylling.jpg',tid:55,portioner:3,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/General_Tso%27s_kylling',
 ing:['400-500 g kyllingebryst, skåret i tern','2 små/mellem æg','1 dl Majsstivelse','3 spsk soya','2,5 dl vand','1 hønsebouillon terning','1,5 spsk riseddike','1 spsk sherry','3 spsk abrikosmarmelade','1 spsk tomat pasta','2 spsk soya','1 spsk jordnøddeolie','1 spsk revet ingefær','1 tsk hakket hvidløg','1 spsk chiliflager (Kan også bruges friske chili)','brød','Ris'],
 trin:['Kyllingen duppes af med pair og skæres i 2 cm store terninger','Æggene piskes og der tilsættes majsstivelse der piskes ind med 3 spsk soya','Bland marinaden godt med kyllingeterningerne og stil i køleskabet for at trække i mindst 15 min.','I en mellemstørrelse skål blandes kyllingebouillon, 1 spsk majsstibelse riseddike, sherry, abrikossyltetøj, tomatpasta, 2 spsk soya og 1 dl vand.','Pisk indholdet i skålen.','Hæld 5 cm rapsolie op i en wokpande. og varm op ved middelhøj varme','Tilsæt kyllingen lidt af gange (del den op i trediedele). Steges i 4 min per portion','Lad kyllingestykkerne tørre på køkkenrulle','Når kyllingen er stegt skiller man sig af med olien','Tilsæt lidt peanutolie og ved middelhøjvarme ristes hvidløg og ingefær i 20 sek.','Tilsæt chiliflagerne og rist dem med i yderligere 20 sek til det hele har fået en tobakbrunskulør.','Tilsæt den blandede boiuillon og bring i kog. Lad det småkoge i 7-10 min til det er blevet tykkere. Evt tilsættes lidt jævner.','Man kan evt efter samg tilsætte 1 spsk honning.','Tilsæt kyllingestykkerne og lad dem koge med i 2 min.','Serveres med snittede skalottelød på toppen']},
{id:'k-grillet-kyllingebryst',kat:'Kød & fars',navn:'Grillet Kyllingebryst',foto:'fotos/retter/v7/k-grillet-kyllingebryst.jpg',tid:45,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Grillet_Kyllingebryst',
 ing:['4 Kyllingebryster','8 spsk Olivenolie','4 tsk paprika','0,5 tsk fint salt','2 tsk løgpulver','3 tsk hvidløgspulver','2 tsk rød karrypasta (mindre hvis man er sart)','3 tsk brun farin','Bagt Kartoffel','Grillet majs'],
 trin:['Bland marinade i en lille skål. Pisk det så det bliver homogent. Tager et par minutter','Mariner kødet i en anden skål. Lad det stå i køleskabet i mindst 15 min','Tænd gasgrillen på fuld direkte varme. (Har du kulgrill skal den selvfølgelig startes allerførst - I nødstilfælde kan retten laves på en pande)','Skru ned når gasgrillen når 250 grader.','Læg nu kyllingebrystet på risten, og luk låget. Grilltiden er fem minutter på hver side - ialt 10 minutter.','Skrue op for varmen når låget er af, og ned når temperaturen igen er 250 grader','Lad kyllingebrystet hvile et par minutter inden servering']},
{id:'k-gulashsuppe',kat:'Supper',navn:'Gulashsuppe',foto:'fotos/retter/v7/k-gulashsuppe.jpg',tid:null,portioner:null,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Gulashsuppe',
 ing:['400 g oksekød i små tern','3 hakkede løg','3 hakkede gulerødder','3 fed hvidløg','3 spsk paprika','1 tsk spidskommen','6 mellemstore skrællede kartofler','1 dåse flåede hakkede tomater','0,8 l bouilllon','1 rød peber peberfrugter','purløg'],
 trin:['Gulerødder hakkes i små 1x1 cm tern','Hvidløg svitses i lidt olie.','Løg hældes i og svitses med','Gulerødder svitses med i 2 min.','Kød puttes ned og brunes','Paprika og spidskommen tilsættes kødet','Flåede tomater, bouillion og Tomatpure tilsættes','Ved svag varme koges suppen i 2-3 timer','Kartofler skrælles og hakkes i 1 cm tern','Rød peber skæres i strimler','Kartofler og Rød Peber tilsættes og suppen koges i yderligere 20 min.','Serveres med en klat creme fraiche på toppen og purløg med brød til']},
{id:'k-kikaertepandekage',kat:'Grønt & vegetar',navn:'Kikærtepandekage',foto:'fotos/retter/v7/k-kikaertepandekage.jpg',tid:65,portioner:2,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Kik%C3%A6rtepandekage',
 ing:['2 dl kikærtemel','2,5 dl vand','1 spsk Honning'],
 trin:['Pisk kikærtemel og vand godt sammen med et piskeris.','Trækker 5 minutter så alle eventuelle melklumper bliver opløst.','Steg pandekagerne på en mellemstor pande i olie.','Hæld kun en lille smule dej på ad gangen, da den er overraskende nem at fordele over hele panden, og pandekagerne bliver lækrest, hvis de er tynde.']},
{id:'k-kokosris',kat:'Ris, korn & grød',navn:'Kokosris',foto:'fotos/retter/v7/k-kokosris.jpg',tid:30,portioner:6,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Kokosris',
 ing:['5 dl Jasmin-ris','2,5 dl kokosmælk','3,5 dl vand','1 tsk salt'],
 trin:['Rens risene i kold vand.','Put risene i en kasserolle med kokosmælken, saltet og vandet. Bring i kog.','Skru ned på lav varme og lad det koge i 15 min.','Lad risene trækker i 10 min og server']},
{id:'k-kylling-med-pesto-og-parmaskinke',kat:'Kød & fars',navn:'Kylling med pesto og parmaskinke',foto:'fotos/retter/v7/k-kylling-med-pesto-og-parmaskinke.jpg',tid:null,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Kylling_med_pesto_og_parmaskinke',
 ing:['4 Kyllingefileter','pesto (både rød og grøn dur)','8 skiver parmaskinke (el. lign.)'],
 trin:['Skær en lomme i kyllingefileterne ved at skære ned langs midten. Skær også lidt ind i siden på kyllingefileten så der bliver godt plads til fyld. Men skær ikke hul igennem kyllingen.','Fyld kyllingefilterne med pestoen.','Fold parmaskinke omkring kyllingefileterne så pestoen bliver lukket inde i kyllingen. Læg kyllingefileterne i et ovnfast fad.','Sæt fadet i en forvarmet ovn ved 200 grader i 20-25 minutter.']},
{id:'k-kylling-i-karry-med-kokosmaelk',kat:'Kød & fars',navn:'Kylling i karry med kokosmælk',foto:'fotos/retter/v7/k-kylling-i-karry-med-kokosmaelk.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Kylling_i_karry_med_kokosm%C3%A6lk',
 ing:['1 løg','2 æbler','2 fed hvidløg','2 snack peber','500 g kylling','1-2 dåser kokosmælk','2 spsk karry','2-3 dl kogevand fra kyllingen','soya','Maizena','Salt og peber','4 dl Ris','1 hønsenboullionterning'],
 trin:['Kog kyllingen med 2 hakkede fed hvidløg og salt i 25 min.','Mens kyllingen koger startes med at koge ris. (1 dl ris passer med 1½ dl vand, se emballagen). En hønsebouillon terning koges med og en lille smule salt.','Snackpeber, løg og æbler hakkes.','Tag kylligen op efter 25 min. kogning. Træk den fra hinanden med en gaffel.','Svits grønsagerne kort, og hæld karry over hvorefter kyllingen tilsættes sammen med 2-3 dl kogevand.','Kan eventuelt jævnes med lidt maizena.','Serveres med Soya ved bordet']},
{id:'k-lammegryde',kat:'Kød & fars',navn:'Lammegryde',foto:'fotos/retter/v7/k-lammegryde.jpg',tid:60,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Lammegryde',
 ing:['450 g koldt stegt lammekød','2 tsk friskhakket persille','1 mellemstort løg','5 cm hel kanel','salt og peber','en knivspids gurkemeje (el safran)','2 tsk rødvinseddike','2 dl rød druesaft','4 tsk flydende honning'],
 trin:['Skær kødet i småstykker og kom dem i gryden, hak løget og persillen fint og kom det sammen med den hele kanel i gryden. Drys gurkemejen over kødet og tilsæt rødvinseddiken og druesaften.','Varm det hele op til kogepunktet og lad det derefter småkoge for svagt blus i 15-20 minutter. Tilsæt honningen og smag til med salt og peber.','Retten er nu klar til servering.']},
{id:'k-lasagne-fra-bunden',kat:'Pasta & nudler',navn:'Lasagne fra bunden',foto:'fotos/retter/v7/k-lasagne-fra-bunden.jpg',tid:210,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Lasagne',
 ing:['50 g smør','2 løg','500 g magert oksekød','1 dåse hakkede/flåede tomater (400 g)','3 fed hvidløg','tomatpuré (75 g)','1 laurbærblad','salt','friskkværnet peber','3 spsk Edelsüss Paprika','0,5 tsk Oregano','2 Laurbærblade','8 Lasagneplader','0,5 l Mornaysovs','Emmentaler'],
 trin:['Hak løgene i tern','Hak hvidløgene','Smelt smørret i en stegegryde','Svits løgene ved middel varme til de bliver blanke.','Sku op til stærk varme og tilsæt oksekødet i portioner.','Steges til det har taget farve og smulrer.','Tilsæt Tomater, pure og krydderier og skru ned på svag varme og læg låg på stegegryden. Jo svagere varme og jo længere tid jo bedre','Når det er færdig kan låget tages af og man kan lade det koge ind så konsistensen bliver den rigtige','Lasagnepladerne kan forkoges i 3 min i kogende vand. Så undgår man at de knaser indeni. Kan skippes.','Læg lasagneplader i bunden og derefter lagvis kødsovs - Mornaysovs - lasagneplader. Slut af med et tyndt lag reven emmentaler','I ovnen ved 200 grader varmluft i 25 min']},
{id:'k-lynstegt-oksekoed-med-hvidloeg-og-peberf',kat:'Wok',navn:'Lynstegt oksekød med hvidløg og peberfrugt',foto:'fotos/retter/v7/k-lynstegt-oksekoed-med-hvidloeg-og-peberf.jpg',tid:40,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Lynstegt_oksek%C3%B8d_med_hvidl%C3%B8g_og_peberfrugt',
 ing:['2 spsk olivenolie','500 g skært oksekød','6 spsk soya','3 fed hvidløg','1 løg (gerne rødløg)','3 røde/gule peber','250 g champignon'],
 trin:['Hak hvidløget fint.','Skær oksekødet i strimler, hvis det ikke er det i forvejen.','Læg nu hvidløg, oksekød, soya og olivenolie i en frysepose. Massér det hele godt sammen og lad det ligge og lynmarinere, mens du ordner resten.','Skyl og rens peberfrugter og champignon og skær dem i strimler og halve. Skær løget i tynde både. Lynsteg grøntsagerne i hold i lidt olivenolie i en wok eller dyb pande. Stil det hele til side.','Sæt nu risene til at koge efter anvisningen på pakken.','Tilsæt lidt ekstra olivenolie til wok eller pande og hæld kød og marinade på. Lynsteg til kødet er, som du vil have det. Pas på ikke at give det for meget, så det bliver tørt. Tilsæt grøntsagerne og rør et par gange, til det hele er blandet godt sammen.']},
{id:'k-mexicansk-bolognese',kat:'Pasta & nudler',navn:'Mexicansk Bolognese',foto:'fotos/retter/v7/k-mexicansk-bolognese.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Mexicansk_Bolognese',
 ing:['350 g hakket oksekød','200 g cheddar (gerne lagret)','2 dl piskefløde','Revet parmesan','1 dåse hakkede tomater','3 spsk Tomatpure','1 rød peberfrugt','5 syltede jalapenos','3 spsk mexicansk krydderi el tacomix','7 dl okebouillon','1 løg','4-6 fed hvidløg','4 forårsløg','Olie, salt og peber'],
 trin:['Hak forårsløg, løg og hvidløg.','Riv Cheddaren','Varm olie i en dyb sauteepande el gryde, svits løg, forårsløg og hvidløg i et par min.','Tilsæt kødet og svits det indtil det er godt brunet','Tilsæt peberfrugt, jalapenos og mexicansk krydderi/tacomix og varm i et par minutter','Kom tomatpure i og varm det et par minutter hvorefter de hakkede tomatter, pasta og bouillon tilsættes (ikke det hele uden at tjekke konsistensen)','Lad pastaen koge i retten ofte et par minutter længere end der anbefales på pakken. Tilsæt evt mere bouillon for at holde konsistensen. Pas på at retten ikke brænder på og rør hyppigt rundt','Tilsæt den revne cheddar i retten, rør rundt til den er smelten og smag til med salt og peber','Drys lidt forårsløg, jalapenos over retten og server']},
{id:'k-mongolian-beef-med-foraarsloeg',kat:'Wok',navn:'Mongolsk oksekød med forårsløg',foto:'fotos/retter/v7/k-mongolian-beef-med-foraarsloeg.jpg',tid:40,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Mongolian_Beef_med_for%C3%A5rsl%C3%B8g',
 ing:['1 spsk olivenolie','500 g skært oksekød','2,5 dl brun farin','1 tsk revet ingefær','2 dl soya','2 dl vand','1,2 dl Majsstivelse','2 spsk fint hakket hvidløg','1 bundt forårsløg','2 røde peber','1 håndfuld frisk koriander','Salt og peber'],
 trin:['Skær køddet i små mundrette bidder','Put kødstykkerne i en skål og hæld majsstivelsen op i skålet.','Bland kødet godt så alt er dækket og lad det stå mindst 10 minutter så væden fra kødet er suget op.','Varm olie op og svits hvidløg og ingefær over medium varme i ½ min.','Tilsæt soja, vand og farin og kog i 4 minutter på medium høj varme indtil sukkeret er opløst og sovsen koger og fortykker.','Fjern sovsen fra varmen og sæt tilside.','Under høj varme varmes 2½ dl olie op i en wok.','Overskydende majsstivelse rystes af','Kødet tilsættes (Pas på det sprøjter nemt og er meget varmt) i små portioner ad gangen.','Steges så overfladen er blevet crispy og brunet (ca 2 min)','Fjern kødet i med en hulske og lad det dryppe af på køkkenrulle','Hæld olien ud og tilsæt kødet','Efter 20 sek tilsættes soyasaucen, forårsløg og rød peber.','Lad det koge i 2 min til forårsløgene er blevet bløde og grønne']},
{id:'k-mormors-sild',kat:'Danske klassikere',navn:'Mormors sild',foto:'fotos/retter/v7/k-mormors-sild.jpg',tid:null,portioner:null,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Mormors_sild',
 ing:['4 marinerede sildefileter','3 dl eddike','0,5 dl sukker','1 lille gulerod i tynde skiver','2 rødløg i tynde ringe','2 laurbærblade','1 spsk hele peberkorn'],
 trin:['Sukker og eddike gives et opkog med gulerod og krydderier (kog - sluk - af blusset). Herefter afkøles det helt.','Sildefileterne skæres i små stykker og lægges i lagen, og rødløgsringene lægges over. Retten sættes på køl i ca. 1 døgn inden den sættes på bordet.']},
{id:'k-oksekoed-i-strimler-med-roed-karry-og-ko',kat:'Wok',navn:'Oksekød i strimler med rød karry og kokosmælk',foto:'fotos/retter/v7/k-oksekoed-i-strimler-med-roed-karry-og-ko.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Oksek%C3%B8d_i_strimler_med_r%C3%B8d_karry_og_kokosm%C3%A6lk',
 ing:['1 spsk olivenolie','3 spsk rød karrypasta','2 fed hvidløg','1 spsk friskrevet ingefær','400 g okseinderlår i strimler','1-2 dåser kokosmælk','2 spsk brun farin','Saft af 1 citron','3 spsk fiskesauce','1 peberfrugt','1 bundt Forårsløg','Salt og peber','3 dl Ris','1 bundt frisk koriander','1 flækket, udkernet agurk i skiver','1 rødløg i skiver'],
 trin:['Varm olien op i en gryde og svits karrypastaen heri. Tilsæt presset hvidløg, friskrevet ingefær og oksekød. Svits et øjeblik og vend det godt sammen.','Tilsæt kokosmælk, brun farin, citronsaft og fiskesauce og lad kødet simre i ca. 15 min. Smag til med salt og peber.','Skær peberfrugterne i strimler og snit forårsløgene. Lad dem koge med de sidste 3 min.','Kog risene som angivet på emballagen. Vend agurkeskiverne med rødløg-skiverne i en lille salat skål.','Pynt gryderetten med frisk koriander og servér den med ris og agurkesalat.']},
{id:'k-oksekoed-i-oesterssauce-med-champignon-o',kat:'Wok',navn:'Oksekød i østerssauce med champignon og forårsløg',foto:'fotos/retter/v7/k-oksekoed-i-oesterssauce-med-champignon-o.jpg',tid:30,portioner:2,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Oksek%C3%B8d_i_%C3%B8sterssauce_med_champignon_og_for%C3%A5rsl%C3%B8g',
 ing:['ca. 6 – 7 forårsløg','250 g champignon','olie til stegning','400 g mørt oksekød','5 fed hvidløg','70 ml østerssovs','ca. 0,5 – 1 dl vand','ca. 1 – 2 tsk sukker','hvid peber','1 spsk fiskesauce','3 dl Ris','1 bundt frisk koriander','1 flækket, udkernet agurk i skiver','1 rødløg i skiver'],
 trin:['Skær forårsløg i 3 centimeter lange stykker.','Rens champignon, og skær dem.','Varm en smule olie i en wok eller en stor pande, og steg champignon indtil de har afgivet deres væde. Sæt tilside.','Imens skæres oksekødet i tynde strimler.','Pres hvidløgene i en hvidløgspresser.','Varm lidt olie i wokken, og svits hvidløg til det så småt begynder at blive gyldent.','Tilsæt oksekød, og brun det på alle sider ved høj varme.','Tilsæt champignon, østerssovs, vand, sukker, hvid peber og fiskesovs.','Smag til med yderlige sukker, peber eller fiskessauce hvis nødvendigt.','Tilsæt forårsløg (gem evt. en smule til pynt), vend dem godt sammen med resten, og server straks med kogte jasminris.']},
{id:'k-oksekoed-med-sesamfroe',kat:'Wok',navn:'Oksekød med sesamfrø',foto:'fotos/retter/v7/k-oksekoed-med-sesamfroe.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Oksek%C3%B8d_med_sesamfr%C3%B8',
 ing:['300 g okseinderlår i strimler (el. skært oksekød)','3-4 forårsløg, i skrå skiver på ca. 1 cm','100 g sukkerærter','1 gulerod i stave','2 spsk fiskesovs','1 spsk sukker','1 håndfuld bønnespirer','2 tsk hvidløg, finthakket','3 tsk ingefær, finthakket','2 spsk sort chilipasta, middelstærk','4-6 friske små røde chili, strimlet og uden kerner','0,5 dl uskallede sesamfrø','4 spsk olie','2 spsk sesamolie','ris eller nudler'],
 trin:['Lav marinaden af hvidløg, ingefær, sort chilipasta, chilistrimler, sesamfrø, olie og sesamolie. Bland kødet i og lad det stå i mindst 1 time, gerne længere for eksempel natten over.','Steg det marinerede kød i en wok sammen med løg, indtil det er gennemstegt - 5-6 minutter.','Kom sukkerærter i til sidst, de skal kun stege et øjeblik, så de er sprøde ved servering.','Smag til med fiskesovs og sukker.','Pynt med korianderblade og evt. chilistrimler og server retten straks med kogte ris eller nudler.']},
{id:'k-ovnbagt-pastaret-med-hakket-oksekoed',kat:'Pasta & nudler',navn:'Ovnbagt pastaret med hakket oksekød',foto:'fotos/retter/v7/k-ovnbagt-pastaret-med-hakket-oksekoed.jpg',tid:120,portioner:7,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Ovnbagt_pastaret_med_hakket_oksek%C3%B8d',
 ing:['700 g pasta','1 kg hakket oksekød','1 hakket løg','2 bouillonterninger (hønse- eller okse)','1 dåse pastasovs','3 æggehvider','2 spsk rasp','0,6 dl rødvin','2 spsk olivenolie','125 g reven ost (bedst med cheddar men pizzaost kan også bruges)','2 spsk hvedemel','0,6 dl mælk','3 æggeblommer','50 g smør'],
 trin:['Pastaen og kødet laves først. Det gør ikke noget, hvis det er koldt; det skal alligevel i ovnen.','Pastaen koges efter pakkens anvisninger. Vandet hældes fra, og pastaen rystes i en sigte.','Æggehviderne piskes let, og blandes med pastaen i gryden.','Pastaen deles i to dele. Én til bunden, og én til toppen, som skal blandes med ostesaucen','Hak løget, svits det på panden, og steg oksekødet så væden fordamper.','Tilsæt vin, tomatsovs, og smag det til med salt og peber. Man kan evt. tilsætte lidt chili, hvis man kan lide stærk mad. Har man ikke vin kan man nøjes med bouillion.','Når det er kogt godt igennem, tages panden (gryden) af varmen og køles af.','Smørret smeltes under svag varme, og melet tilsættes med grundig omrøring.','I løbet af 1 min bliver det gyldent og ensartet, hvorefter det fjernes fra varmen, mens mælken tilsættes lidt af gangen, under omrøring.','Saucen koges under moderat varme i 5 minutter, eller indtil den koger og bliver tyk. Tages af varmen hvorefter æggeblommerne og osten røres i.','Halvdelen af pastaen uden ostesauce anbringes i et stort ovnfast fad.','Kødblandingen hældes over, og den sidste halvdel af pastaen røres op med ostesaucen og fordeles over kødlaget.','Det hele drysses med rasp, og bages ved 180 grader i 45 min.']},
{id:'k-pasta-med-gorgonzola-og-bacon',kat:'Pasta & nudler',navn:'Pasta med Gorgonzola og Bacon',foto:'fotos/retter/v7/k-pasta-med-gorgonzola-og-bacon.jpg',tid:30,portioner:2,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Pasta_med_Gorgonzola_og_Bacon',
 ing:['300 g pasta','250 g bacon i tern','250 g mild gorgonzola','2 løg','1 dl fløde','Olie, salt og peber'],
 trin:['Skær løgene i tern','Hak hvidløgene','Steg baconternene','Kog pastaen indtil den er al dente. I mellemtiden','Tilsæt løgene og hvidløget til baconet','Skær gorgonzolaen i terninger','Tilsæt fløden og varm op på svag varme','Hæld bacon og løg udover pastaen','Hæld sovsen over']},
{id:'k-pasta-med-oksekoed-i-strimler-i-floedeso',kat:'Pasta & nudler',navn:'Pasta med Oksekød i strimler i flødesovs',foto:'fotos/retter/v7/k-pasta-med-oksekoed-i-strimler-i-floedeso.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Pasta_med_Oksek%C3%B8d_i_strimler_i_fl%C3%B8desovs',
 ing:['600 g Oksekød i strimler','500 g pasta (penne f.eks.)','4 dl piskefløde (jeg brugte faktisk 0,5 dl 8% fløde og 1 dl letmælk. Det kan man sagtens!)','500 g Champignoner','5 løg','Rucola','5 fed hvidløg','Revet parmesan','Salt og peber'],
 trin:['Hak løgene og skær champignonerne i skiver','Steg kødet hurtigt med godt med salt og peber. Læg det til side.','Kog vandet til pastaen og når det spilkoger tilsættes pastaen efter anvisning på pakken','Steg de hakkede løg + skiveskåret champignon med hvidløg, salt og peber.','Tilsæt fløde og lad det simre lidt. I mellemtiden har du fået vandet op at koge.','Smæk det hele i en tallerken, læg rucola på toppen sammen med en god omgang revet parmesan.']},
{id:'k-pasta-med-chorizo',kat:'Pasta & nudler',navn:'Pasta med chorizo',foto:'fotos/retter/v7/k-pasta-med-chorizo.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Pasta_med_chorizo',
 ing:['500 g frisk pasta','200 g chorizo','2 dl piskefløde','Revet parmesan','4 spsk Tomatpure','1 chilipeber','1 løg','4-6 fed hvidløg','1 tsk fennikelfrø','Olie, salt og peber'],
 trin:['Kog pastaen indtil den er al dente. Skær chorizoen i grove tern, hak chili, løg og hvidløg.','Varm olie i en pande, svits fennikelfrø kort og tilsæt chorizo, chili, løg og hvidløg, og steg videre i et par min. Kom tomatpure og fløde ved, rør og smag til med salt og peber. Vend pandens indhold sammen med pastaen, og slut af med rigelige mængder af friskrevet parmesan.','Servér med godt brød og en god salat.']},
{id:'k-pasta-med-salsiccia',kat:'Pasta & nudler',navn:'Pasta med salsiccia',foto:'fotos/retter/v7/k-pasta-med-salsiccia.jpg',tid:30,portioner:2,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Pasta_med_salciccia',
 ing:['500 g pasta','400 g salsiccia','200 g mascarpone','2 tsk basilikum','2 spsk Tomatpasta','1 dåse hakkede tomater','3 fed hvidløg','1 løg','50 g fintreven parmesan','1 svinebouilloin terning','2 tsk chiliflager','2 løg','Olie, salt og peber'],
 trin:['Skær løgene i tern','Hak hvidløgene','Skær salsiccia pølserne og pres farsen ud i små stykker på en pande','Steges ved mellemhøj varme i 8 min med 1 spsk olie','Tilsæt løgene, rød peber, chili, basilikum og hvidløget til panden','Steg i et par minutter og tilsæt tomatpastaen','Start pastaen og kog pastaen indtil den er al dente.','Tilsæt bouillion terningen med 1 dl af pastavandet. Kog lidt ind','Tilsæt Mascarponen, tomaterne, og parmesan','Lad det simre i ti minutter. Smages til med salt og peber og konsistensen justeres med pastavand','Serveres med frisk parmesan']},
{id:'k-pizza-napoli',kat:'Unges favoritter',navn:'Pizza Napoli',foto:'fotos/retter/v7/k-pizza-napoli.jpg',tid:180,portioner:8,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Pizza_Napoli',
 ing:['50 g gær','2,5 dl Lunkent vand','1 tsk Salt','1 spsk Olivenolie','350 g Hvedemel','500 g Tomater','150-200g Emmentaler- eller Samsø ost','50 g Reven parmesanost','2 spsk Olivenolie','0,5-1 tsk. Basilikum','0,5-1 tsk. Oregano','Salt, Peber'],
 trin:['Pizzadejen tilberedes som en gærdej og hæves 2 timer.','Dejen rulles tyndt ud på bagepladens størrelse og lægges på den smurte plade.','De udskivede tomater og osteterninger fordeles over dejen, idet der holdes 2cm fri fra kanten.','Pizzaen drysses med den revne parmesanost og krydderier og kanterne foldes ind.','Kanterne pensles med olie og resten dryppes over fyldet.','Pizzaen bages straks ved 250° i ca. 20 min. og serveres varm']},
{id:'k-risotto-med-svampe-og-parmesan',kat:'Ris, korn & grød',navn:'Risotto med svampe og parmesan',foto:'fotos/retter/v7/k-risotto-med-svampe-og-parmesan.jpg',tid:45,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Risotto_med_svampe_og_parmesan',
 ing:['500 g rensede svampe','1 stort løg','3 fed hvidløg','300 g risottoris','1 l hønsebouillion','2,5 dl hvidvin','75 g smør','100 g frisk parmesan','0,5 bundt persille','Rapsolie'],
 trin:['Hak halvdelen af svampene i små stykker, og den anden halvdel i lidt større mundrette stykker','Hak Løg og hvidløg','Svits løg og hvidløg i nogle minutter ved middel varme i olien. De skal ikke tage farve (brun)','Tilsæt de finthakkede svampe og steg dem med i et par minutter','Skru op for varmen og tilsæt risene og svits dem i 1 minut','Tilsæt hvidvinen og lad den fordampe under omrøring','Hæld bouillionen i lidt ad gangen. Der skal røres rundt hele tiden.','Efter 15-20 minutter er risene blevet al dente. De skal være møre men ikke være udvande og stadig have bid. Smag til.','I en lille pande steges de de store champignon stykker i smør. Krydr med salt og peber.','Tilsæt 50 g smør og parmesan til risottoen. Rør rundt og served med de store svampestykker og persillen.']},
{id:'k-roastbeef',kat:'Kød & fars',navn:'Roastbeef',foto:'fotos/retter/v7/k-roastbeef.jpg',tid:40,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Roastbeef',
 ing:['ca. 0.8 - 1.2 kg Roastbeef','2,5 dl piskefløde','2,5 dl vand','salt','friskkværnet peber','olivenolie','1 løg','1 oksebouillion terning','3 laubærblade','10 tørrede enebær'],
 trin:['Kødet tages ud af køleskabet og gnides med 2 tsk salt. Dæk til med viskestykke og lad den stå i 1 time på køkkenbordet.','Hæld lidt olie i stegegryden og brun kødet ved høj varme godt på alle sider','Put salt og peber på stegen når du er færdig med at brune','Tilsæt vand, løg, enebær og piskefløde','Lag kødet simre ved svag til middelvarme. Brug stegetermometer. Skal vise 55 grader så er retten færdig (lille halv time)','Tag stegen op af gryden og pak ind i staniol. Lad hvile i 20-30 min.','Si det sovsen og smid det faste (løg, laurbær og enebær ud).','Smuldr oksebouillionterningen i sovsen','Lad sovsen simre mens stegen trækker','Smag sovsen til med salt og peber og tilsæt kulør så den får den farve du vil have.','Synes du den er for tynd kan du montere den (piske koldt smør eller fløde i for at gøre den jævn, blank og fyldig. Smørret skal tilsættes lidt ad gangen, mens der piskes.)']},
{id:'k-rosmarinkartofler',kat:'Grønt & vegetar',navn:'Rosmarinkartofler',foto:'fotos/retter/v9/k-rosmarinkartofler.jpg',tid:60,portioner:6,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Rosmarinkartofler',
 ing:['1 kg små kartofler','0,5 dl olivenolie','3 spsk Edelsüss Paprika','2 spsk tørret Rosmarin','1 tsk tørret Oregano','6 fed hvidløg','0,5 spsk salt','friskkværnet peber'],
 trin:['Start med at tænde ovnen på 225 grader (alm ovn, ikke varmluft).','Vask kartoflerne godt. Skær dem i kvarte. Placer dem i en bageform med bagepapir.','Rør ingredienserne til marinaden i en skål.','Hæld marinaden over kartoflerne og vend det godt rundt.','Sæt bagepladen med kartoflerne i ovnen. Bag dem 30 min. Røres rundt undervejs','Efter de 30 minutter skrues temperaturen op på 250 grader. Bages i 10-15 minutter, til kartoflerne er sprøde og lidt mørke.']},
{id:'k-salat-med-rejer-og-avocado',kat:'Grønt & vegetar',navn:'Salat med rejer og avocado',foto:'fotos/retter/v7/k-salat-med-rejer-og-avocado.jpg',tid:20,portioner:2,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Salat_med_rejer_og_avocado',
 ing:['1,5 dl brøndkarse','100 g rejer i lage eller optøede, frosne','50 g mellemlagret ost 24% i små tern','1 moden avocado (ca. 200 g)','2 tsk friskpresset limesaft','tørrede knuste røde krydderbær','Baguette der skives tyndt og ristes'],
 trin:['Fordel brøndkarsen på portionstallerkener. Anret herpå afdryppede rejer og ostetern.','Flæk avocadoen på langs og fjern sten og skind. Skær den halverede avocado i "vifter" og anret dem på tallerkenerne.','Dryp frisk limesaft over salaten og pynt med knuste røde krydderbær.']},
{id:'k-shepherd-s-pie',kat:'Kød & fars',navn:'Hyrdetærte med kødsovs og kartoffelmos (shepherd\'s pie)',foto:'fotos/retter/v7/k-shepherd-s-pie.jpg',tid:50,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Shepherdspie',
 ing:['1 løg','4 fed hvidløg','1 spsk smør/olie','5-600 g hakket oksekød','1 dåse hakkede, flåede tomater','1 spsk kalvefond','1 tsk oregano','1 tsk timian','1 tsk basilikum','Chili efter smag','Salt','Peber','1 helt blomkål','0,5 l vand','50 g smør','0,5 dl piskefløde','50 g revet parmesan + 25 g til gratinering','1 tsk revet muskatnød','Salt','Peber','Persille til servering'],
 trin:['Pil og hak løg og hvidløg fint.','Varm smørret i en tykbundet gryde.','Svits løg og hvidløg i et par minutter under omrøring.','Tilsæt kødet og brun det.','Tilsæt de hakkede tomater, fond og krydderier.','Lad det simre under låg i minimum 20 minutter.','Del blomkålen i store buketter og kog dem møre i vand.','Si kogevandet fra og tilsæt smør, fløde, ost, muskat, salt og peber.','Blend det hele med en stavblender.','Tænd ovnen på 225 grader.','Hæld kødsaucen i et smurt, ildfast fad.','Fordel blomkålsmosen over, så det danner to lag.','Drys med parmesan. Gratinér pien i ovnen i 25-30 minutter.','Tag den færdige pie ud, top med friskhakket persille og server.']},
{id:'k-kyllinge-og-majssuppe',kat:'Supper',navn:'Kyllinge- og majssuppe',foto:'fotos/retter/v7/k-kyllinge-og-majssuppe.jpg',tid:40,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Southern-Style_Chicken_%26_Corn_Chowder',
 ing:['600 g kyllingefileter (ca. 4 stk)','2 spsk olivenolie','2 Store løg','6 gulerødder','4 fed hvidløg','2 røde peber','3 terninger Hønse bouillion','800 ml koldt vand','1,25 dl fløde','500 g majs (drænet vægt)','2 spsk mel','1 tsk cayenne peber','0,5 tsk chili','Salt','Peber'],
 trin:['Hak løg, hvidløg (eller brug knust hvidløg i bæger),','Snit gulerødder i tynde skiver, og hak de rød pebre i stykker af ½ cm.','Skær kyllingefileten i tern,','Varm olien i en stor gryde, og svits bacon til det er godt stegt','Saml baconet op i skål og gem det til senere','Løg svitset i resterne af fedtstoffet (evt. tilsæt lidt mere olie','Tilsæt løg og gulerodsskiver, og steg videre i 5 minutter under omrøring indtil grøntsagerne er bløde','Tilsæt hvidløg og rør rundt i 30 sek indtil man kan dufte hvidløget.','Tilsæt rød peber og majs og lad det koge ved mellem varme i 10 min.','Drys 2 spsk mel ned i gryden og lad det simre videre under konstant omrøring i 5 min','Vand og boillionterninger bringes i kog i en anden gryde','Tilsæt boullionen og kyllingternene til grøntsagsblandingen.','Tilsæt cayennepeber og chili og lad det simre i 20 min.','Tilsæt fløde, og smages til med salt, cayenne og peber.','Serveres i en suppeskål og drys med de ristede bacontern og evt. persille.']},
{id:'k-speltbroed',kat:'Bagning & kager',navn:'Speltbrød',foto:'fotos/retter/v9/k-speltbroed.jpg',tid:null,portioner:null,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Speltbr%C3%B8d',
 ing:['500 g speltmel (fuldkorn)','5 dl vand','25 g gær','1 tsk salt'],
 trin:['Melet stilles frem i god tid, så det kan få stuetemperatur. Gæren røres ud i vand (eventuelt tilsat honning). Mel og salt blandes. Hvis olivenolie ønskes i dejen, skal den blandes i gærvandet. Melet røres i gærvandet, og man ælter dejen grundigt.','Dejen stilles til hævning ved stuetemperatur under et fugtigt viskestykke. Efter ca. 4 times hævning, slår man dejen ned og former brødet. Det lægges på en smurt eller melet plade og stilles til efterhævning ved stuetemperatur under det fugtige viskestykke.','Når brødet er hævet til mindst dobbelt størrelse, varmer man ovnen op til 200°. Når den er varm, sætter man brødet ind i midten af ovnen, hvor det bager i ca. en halv time.']},
{id:'k-spicy-rejer-i-hot-tomatsovs',kat:'Fisk',navn:'Rejer i stærk tomatsovs',foto:'fotos/retter/v7/k-spicy-rejer-i-hot-tomatsovs.jpg',tid:null,portioner:null,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Spicy_Rejer_i_hot_tomatsovs',
 ing:['1 stort løg (finthakket)','2 jalapeños, (uden korn) finthakket','4 fed Hvidløg','Salt','Peber','2 dåse flåede tomater','175 ml tomatsovs (hjemmelavet eller Dolmio)','1 tsk chiliflager','1 citron','30 flotte rejer'],
 trin:['Varm olie op på en middelvarm pande.','Rist rejerne på en varm pande','Svits løgene i 3 minutter','Tilsæt hvidløg og finthakket jalapenos og svits i 1 min','Tilsæt de flåede tomater og tomatsovsen med chiliflagerne og citronskallen. Bring i kog og lad det simre i 5-10 minutter','Tilsæt rejerne og lad dem suge kraften i 5 minutter']},
{id:'k-teriyakikylling-i-wok',kat:'Wok',navn:'Teriyakikylling i wok',foto:'fotos/retter/v7/k-teriyakikylling-i-wok.jpg',tid:40,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Teriyaki_Kylling',
 ing:['600 g Kyllingelår','1.8 dl soya sauce','4 fed hvidløg','9 spsk farin','3 spsk sesamolie','2 stokke broccoli','1 spsk Maizenamel','2 spsk vand','25 g smør','Ris'],
 trin:['Bland soya, farin og sesamolie i en lille skål.','Steg kyllingelårerne på en stor pande til det er lysebrune og gennemstegt','Kog risene i vandet efter anvisningen på pakken','I en stor gryde puttes 2 cm vand i bunden og bringes i kog.','Når lårene er stegt tilsættes hvidløget i midten af panden og svitses.','Soyablandingen tilsættes panden og varmes igennem til broccolien er færdig','Tilsæt den opløste Maizena til panden','Put broccolien i gryden med de 2 cm vand. Rør rundt efter 2 min. Hæld vandet fra efter 4 min. Tilsættes 25 g smør.','Serveres med ris.']},
{id:'k-tomatsalsa',kat:'Grønt & vegetar',navn:'Tomatsalsa',foto:'fotos/retter/v7/k-tomatsalsa.jpg',tid:10,portioner:null,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Tomatsalsa',
 ing:['1 dåse hakkede tomater','2 fed hvidløg','1 rødløg','1 tsk koriander','1 spsk chiliflager','1 rød peber'],
 trin:['Peber hakkes fint','Pil hvidløg og rødløg og hak begge dele i små tern.','Blandes sammen']},
{id:'k-vandmelonsalat-med-feta-og-oliven',kat:'Grønt & vegetar',navn:'Vandmelonsalat med feta og oliven',foto:'fotos/retter/v7/k-vandmelonsalat-med-feta-og-oliven.jpg',tid:20,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Vandmelonalat_med_feta_og_oliven',
 ing:['1 lille vandmelon eller 0,5 stor','1 håndfuld rucola','50 stenfri oliven','1 løg','100 g Feta','3 spsk sherryeddike','0,5 dl olivenolie','Salt','Peber'],
 trin:['Befri melonen for skal','Skær melonen i ikke alt for små stykker (1 x 2 cm f.eks.)','Skyl rucolaen og slyng det tørt','Bland vandmelon rucola og løg i et stort fad','Smuldr feta over salaten','Krydr med Salt og peber (Forsigtig med saltet, da Feta er meget salt','Hæld olie og eddike over salaten og server']},
{id:'k-wraps-med-spicy-kylling',kat:'Mexicansk & street food',navn:'Wraps med stærk kylling',foto:'fotos/retter/v7/k-wraps-med-spicy-kylling.jpg',tid:120,portioner:6,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Wraps_med_spicy_kylling',
 ing:['1 hel kylling (ca. 1400 g)','12 hele peberkorn','2 fed hvidløg','4 Laurbærblade','2 dåse hakkede tomater','1 kanelstang (ca. 5 cm)','2 Stjerneanis','3 tsk chiliflager','2 spsk soya','2 tsk spidskommen','2 friske jalapenos chilier, finthakket','2 løg','2 spsk muscovadosukker','2 spsk tomatpure','2 dåse kidney bønner','1 dl stærk kaffe (gerne expresso)','20 g Mørk Chokolade','olivenolie','Salt og peber','Tortillawraps','Salatblade','Avocado','Smulret Cheddarost'],
 trin:['Kog kyllingen i vand med peberkorn og 2 Laurbærblade (En kylling på 1400 g skal have ca. 1 time). Køles af i gryden med vand(bedst) eller i en skål (hurtigst)','Trevl kyllingekødet med to gafler i uens størrelser.','Varm olivenolie op i tykbundet gryde under medium varme. Brun løgene til de er bløde og gyldne.','Kom hvidløg, spidskommen, kanelstang, 2 laurbærblade, stjerneansis i og svits det i et halvt minut','Kom tomater, tomatpure, frisk chili, muscovadosukker og tomat pure ved og lad det koge i gryden under låg i en halv time. Smages til med salt og peber','Tag låget af og kom bønner i sammen med expressoen. Koges ind uden låg i 10 min.','Kom chokoladen i og lad den smelte og jævne saucen','Kom kyllingekødet i saucen og rør godt rundt. Når det hele er gennemvarmt, er det færdig til servering']},
{id:'k-aeblemuffins-med-abrikoser',kat:'Kage & dessert',navn:'Æblemuffins med abrikoser',foto:'fotos/retter/v7/k-aeblemuffins-med-abrikoser.jpg',tid:35,portioner:null,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/%C3%86blemuffins_med_abrikoser',
 ing:['225 g mel','85 g flormelis','2 tsk bagepulver','2 æg','1,5 dl mælk','0,75 dl vindruekerneolie','1 tsk revet citronskal','1 citron (saften fra den)','3 pigeon æbler eller 2 stk æbler af en anden sort','100 g tørrede abrikoser, som er groft hakkede'],
 trin:['Mel, flormelis og bagepulves blandes godt ud i en skål. I en anden skål piskes æggene sammen med mælk, vindruekerneolie, revet citronskal og saften af en citron.','Æblerne deles i kvarte stykker, kernehuset fjernes og bådene skæres i små tern. De tørrede abrikoser hakkes groft.','Abletern og abrikoser blandes i melet. Elpiskeren bruges til at piske den førskabte væske (æg, mælk osv.) med melet, til det er en jævn konsistens.','Muffindejen fyldes i muffinforme og bages i 15-18 min ved 185°C. Det vil give ca. 10-12 muffins.','Nybagte smager bedst, men kan også spises dagen efter. Hvis du bager mange, kan de også sagtens fryses og tøes op, enten ved stuetemp, køleskab eller i ovn.']},
{id:'k-andesteg',kat:'Julemad',navn:'Andesteg',foto:'fotos/retter/v7/k-andesteg.jpg',tid:360,portioner:4,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Andesteg',
 ing:['en and på godt 3 kg','200 g svesker','3-4 æbler','lidt rodfrugter','salt og peber'],
 trin:['Det er en god ide at købe en and på mindst 3 kg. Når den har den vægt, har den skiftet fjer to gange, og det naturlige fedtlag er dannet. Det giver en federe and, som ikke så let bliver tør. Tag indmaden ud af anden, rens, skyl og tør den godt. Hug vingespidser og hals af, og gem dem til saucen. Gnid anden ind- og udvendigt med 1-2 tsk. groft salt og lidt peber. Anden lægges med ryggen opad på den smurte ovnrist over bradepanden. 1 syrligt æble per kg fugl skylles, skrælles og skæres i både. Sammen med 25-50 gram svesker (uden sten) per kg fugl kommes de i anden. Anden lukkes med en kødnål. Hæld 1 liter vand i bradepanden og evt. et lille løg skåret i både.','Langtidsstegning med stegepose - Kom en teske hvedemel i den tomme pose, fordel det og hæld resten ud. Kom anden i posen og klip et lille hul, så den overskydende damp kan undslippe uden at posen revner. Sæt anden med brystet opad (modsat de øvrige stegemetoder) i en forvarmet ovn v/130*C. lad den stege 5-6 timer. OBS der skal stadig være en bradepande under, men der skal ikke hældes vand i den. Det kan være svært at få et sprødt skind, når man bruger stegepose.','Langtidsstegning - Sæt anden i en forvarmet ovn v/130*C. med brystet nedad lad den stege ca. 4 timer. Vend anden og lad den stege videre med brystet opad i 1-2 timer mere. Altså 5-6 timer i alt. Dryppes med sky/fedt fra bradepanden den sidste time(?) ca. hvert 15. minut for et sprødt skind.','Normal stegning - anden steges i forvarmet ovn ca. 2 timer ved 175-180*C. med brystet nedad, under konstant drypning med det smeltede og opsamlede sky/fedt fra bradepanden - ca. hvert 15. minut. Så får du også et sprødt skind. Vendes og steges yderligere ca. 1 time med brystet opad. I alt ca. 3 timer.','Vingespidser, hals, kråse og hjerte brunes i en gryde, dækkes med suppe eller vand, tilsat timian eller persille, løg, gulerod og andre rodfrugter, salt og peberkorn, og koges mindst 1 time hvorefter suppen sies. Skum fedtet af bradepanden under anden og hæld stegeskyen oven i sovsen, Lad det stå et øjeblik, og skum fedtet af sovsen (det lægger sig foroven), jævnes med lidt fløde (eller meljævning). Smag til med salt og peber og evt. lidt ribsgelé.','Brunede kartofler: Sukker smeltes på en pande, med lige dele smør og sukker (når du har prøvet det nogle gange kan du spare lidt på smørret), hvorefter de kogte, skrællede kartofler forsigtigt vendes i og steges/varmes.','Lad anden hvile ca. 10 minutter inden den skæres ud. Skær lårene fri helt om på ryggen. Del i over- og underlår, hvis de er store. Skær brystet fri på hver side, og del det i 3-4 stykker. Eller del anden på begge sider af rygraden og klip/skær bryst og ryg ud sammen. Til anden serveres sovs, brunede kartofler, rødkål og ribsgelé eller syrligt syltetøj.']},
{id:'k-barbecuesovs',kat:'Sovser',navn:'Barbecuesovs',foto:'fotos/retter/v7/k-barbecuesovs.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Barbecuesovs',
 ing:['2 dl æbleeddike','2 spsk farin','3 spsk ketchup','peber','2 tsk salt','chiliflager','1-2 spsk. tabasco'],
 trin:['* Ingredienserne blandes godt sammen og hældes ud over retten. Er en kold sovs d.v.s. den skal ikke varmes.']},
{id:'k-bechamelsauce',kat:'Sovser',navn:'Bechamelsauce',foto:'fotos/retter/v7/k-bechamelsauce.jpg',tid:null,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Bechamelsauce',
 ing:['50 g smør','50 g hvedemel','5 dl mælk (eller fløde (tykkere sovs) eller vand (tyndere sovs))','1 knsp muskatnød (kan udelades)','salt','peber'],
 trin:['Smelt smørret i en tykbundet gryde ved middel varme. Når smørret er smeltet, tilsættes melet. Der piskes med piskeris, til smør og mel hænger sammen. Tilsæt nu al mælken under stadig piskning. Når mælken koger op, bliver sovsen samtidig tykflydende.','Smag til med salt.','Skrue ned for varmen og lad sovsen simre under låg i mindst 20 min. Rør i sovsen af og til.','Smag til igen med salt, peber og muskatnød.','Er sovesn for tyk hældes mere mælk ve. Er den for tynd tilsættes en klat smør med samme mængde mel']},
{id:'k-brunede-kartofler',kat:'Julemad',navn:'Brunede kartofler',foto:'fotos/retter/v9/k-brunede-kartofler.jpg',tid:null,portioner:null,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Brunede_kartofler',
 ing:['Et kilo små, faste kartofler','100-200 gram sukker','25-50 gram smør'],
 trin:['Forberedelse : Kartoflerne koges med salt. De skal være møre, men ikke for udkogte. Der må gerne være lidt konsistens i dem. Når kartoflerne er kogt færdige, hældes vandet fra, og kartoflerne overhældes med koldt vand for at køle dem lidt af. Pil kartoflerne og stil dem på køl, gerne til dagen efter.','Sukker skal der til :Sukkeret varmes på panden ved middel varme uden omrøring, til det bobler lysebrunt som karamel. Der må gerne være masser af sukker... et lag på omkring en halv centimeter. Tilsæt smørret og lad det smelte, mens du rører forsigtigt.','Karameliserede kartofler : Hæld kartoflerne i den varme sukkermasse. Ryst panden en gang imellem, så kartoflerne bliver gyldne og glaserede over hele overfladen. Du kan hjælpe lidt til med en grydeske, men jo mindre du rører, desto mere glatte og blanke bliver de karameliserede kartofler.','Servering : Server de brunede kartofler til julemiddagen, for eksempel med rødkål og flæskesteg, andesteg eller stegt kalkun.','Mange gæster : Skal du have mange gæster, bør du forberede en pandefuld ad gangen, og derefter holde kartoflerne varme i ovnen ved 75 grader eller i varmeskab.','Kontroverser :Våde eller tørre kartofler? :Der er delte meninger om, hvor vidt der skal bruges våde eller tørre kartofler. \'Støbejernsgryde eller teflon?\' :Der er delte meninger om, hvor vidt der skal bruges teflon eller støbejernsgryde. \'Træske eller metalske?\' :Der er delte meninger om, hvor vidt der skal bruges træske eller metalske.']},
{id:'k-coq-au-vin',kat:'Kød & fars',navn:'Coq au vin',foto:'fotos/retter/v7/k-coq-au-vin.jpg',tid:200,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Coq_au_vin',
 ing:['1 hane på 2 kg','50 g smør, olie','100 g røget flæsk','1,5 spsk hvedemel','1 stort løg','3 fed hvidløg','1 lille glas cognac (eller marc de Bourgogne)','salt','peber','2 kviste timian','1 laurbærblad','150 g champignons','1,5 flaske rødvin (Bourgogne)'],
 trin:['Få slagteren til at partere hanen. Gnid hver del i salt og peber. Opvarm smør og to spsk. olie i en gryde. Tilsæt 100 g røget flæsk, der først er kogt 2 minutter i vand, der lige har nået kogepunktet og derefter skåret i små tern. Tilsæt også det store, groft hakkede løg. Tag løget og flæsket op, når løget er ved at være gyldent og læg det til side på en tallerken.','Kom hanestykkerne ned i gryden. Vend dem så kødet bliver brunet på alle sider. Flamber med cognac som er opvarmet og antændt i en lille kasserolle. Tag kødstykkerne op og læg dem til side på en tallerken.','Kom halvanden spiseskefuld hvedemel i gryden. Pisk godt, indtil fedtstoffet er opsuget. Kom 1½ flaske rød Bourgogne i gryden, pisk jævningen ud, og læg kødstykkerne tilbage deri. Læg derefter løget og flæskestykkerne tilbage i gryden sammen med 2 fed hvidløg, salt og peber, 2 kviste timian og et laurbærblad. Lad det hele koge under låg ved meget svag varme. Væsken må kun lige boble, sådan at duften ikke tabes. Det tager 2-3 timer, alt afhængigt af hanens størrelse og alder. Tilføj eventuelt lidt mere vin, så kødet holdes dækket.','En halv time før afslutning af kogetiden tages låget af, så sovsen kan reduceres en smule. Tilsæt de 150 g champignons, som først er skåret i smalle skiver, der har været stegt i 10 minutter. Lad det hele koge et kvarter før anretningen.','Tallerkenerne kan pyntes med brødskiver, som har været stegt og gnedet med hvidløg.']},
{id:'k-creme-brulee',kat:'Kage & dessert',navn:'Crème brûlée',foto:'fotos/retter/v7/k-creme-brulee.jpg',tid:null,portioner:5,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Creme_Brul%C3%A9e',
 ing:['5 dl fløde','2 dl mælk (kan undværes)','1 stang vanille (kun kornene)','150 g sukker','3 æg (eller 8 æggeblommer)'],
 trin:['Bland det hele undtaget æg/æggeblommerne.','Bring det i kog. Der er tre grunde til at det skal koges. Det smelter sukkeret. Det trækker smagen ud af vanillen. Det gør det nemmere at røre æggene jævnt ud. Rør godt rundt så det ikke brænder på','Tag gryden af varmen når blandingen er kommet i kog','Når det er kølet ned til under 50 grader kommes æggeblommerne i','Pisk æggene godt ud i flødeblandingen så den er uden rester af æg','Kom ca. 1½ dl i hver af de små forme, fx en 8 cm ramekin','Bag i vandbad i ovnen i 30 min. ved 125 gr. (varmluft)']},
{id:'k-culotte',kat:'Kød & fars',navn:'Culotte',foto:'fotos/retter/v7/k-culotte.jpg',tid:null,portioner:4,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Culotte',
 ing:['1 culottesteg','4-5 fed hvidløg','Salt','Peber'],
 trin:['Ovnen tændes. Temperatur 180 grader .','Senerne på bagsiden fjernes med en skarp kniv. "Sværen" på oversiden skæres i tern med en skarp kniv. Undgå at skære ned til kødet','Stegen sættes ind i et stegefad (uden vand) i den 180 grader varme ovn','Bliver i ovnen alt efter vægt (Se tabellen nedenunder) (Step 1).','Tages ud og stilles på en rist på køkkenbordet alt efter vægt (Se tabellen nedenunder) (Step 2)','Bliver i ovnen alt efter vægt (Se tabellen nedenunder) (Step 3).','Tages ud og stilles på en rist på køkkenbordet alt efter vægt (Se tabellen nedenunder) (Step 4)','Stegetermometer placeres med spidsen i den tykkeste del godt inde i kødet. Bliver i ovnen til det viser 57 grader. (Lidt mindre hvis man er til mere rødt kød) (Step 5).','Hviler pakket ind i 3-4 lag alufolie alt efter vægt (Se tabellen nedenunder) (Hvile).','F.ex. salat','Flødekartofler','Portobellosauce']},
{id:'k-fredsfisk-vegetarisk',kat:'Grønt & vegetar',navn:'Fredsfisk (vegetarisk)',foto:'fotos/retter/v7/k-fredsfisk-vegetarisk.jpg',tid:40,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Fredsfisk',
 ing:['300 g store pastinakker','2 dl kikærtemel','ca. 2 – 2,5 dl. vand','0,5 tsk karry','1 knivdspids røget paprika','1 tsk almindelig paprika','1 fed hvidløg','2 tsk havsalt','Friskkværnet peber','Rasp til panering'],
 trin:['Pastinakkerne skrælles og skæres derefter i ca. ½ cm tykke skiver på langs.','Skiverne bages i ca. 10 minutter i ovnen ved 200 grader, uden olie da dejen har lettere ved at sidde fast på de bagte pastinakstykker, når de er tørre og oliefrie.','Mens pastinakkerne bages forberedes dejen de skal dyppes i. Kikærtemel, vand og krydderier blandes (den skal være så tyk som en pandekagedej)','De afkølede pastinakskiver vendes i føørst dejen og derefter i rasp (eller sesamfrø eller majsmel for en glutenfri version), hvorefter de steges i olie ved middel varme til de bliver let gyldne. De kan også bages i ovnen, uden eller penslet med lidt olie.','De drysses med havsalt på begge sider mens de endnu er lune.','* De kan spises lune eller kolde på rugbrød.']},
{id:'k-spansk-kartoffeltortilla',kat:'Æg & hurtigt',navn:'Spansk kartoffeltortilla',foto:'fotos/retter/v7/k-spansk-kartoffeltortilla.jpg',tid:30,portioner:2,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Kartoffel_Tortilla',
 ing:['8 æg','700 g kartofler','1 rød peber','2 Løg','3 fed Hvidløg','olivenolie','salt og peber'],
 trin:['Skræl katroflerne og skær det i små stykker svarende til en bid','Hak peberfrugt løg og hvidløg','Pisk Æggene og tilsæt lidt salt og peber','Hæld rigeligt olivenolie på en pande med middellav varme. Når olien er varm lægges kartoffelstykker, løg, hvidløg og rød peber i. Lad det simre til kartoflerne er bløde.','Si indholdet fra panden og put det over i en skål','Hæld olien væk (spanierne gemmer den og genbruger den til at stege i)','Hæld de piskede æg sammen med kartoffelblandingen i skålen.','Tilsæt lidt af olien og hæld æggekartoffelblandingen i.','Simrer til den er fast med låg på.','Vendes på et skærebræt så begge sider steges.']},
{id:'k-kibinai',kat:'Kød & fars',navn:'Kibinai',foto:'fotos/retter/v7/k-kibinai.jpg',tid:null,portioner:null,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Kibinai',
 ing:['900 g mel','400 g smør','300 g smetana (et østeuropæisk cremefraicheagtigt mejeriprodukt)','5 æg','salt','500 g lammekød','1 løg','2 spsk vand','salt','peber'],
 trin:['Mel og smeltet smør røres sammen, smetana og æg røres i og tilsættes 2 knivspids salt. Dejen hviler i køleskabet ca 2 timer.','Skær kødet i små tern og hak løget. Tilsæt salt, peber og 2 spsk. vand.','Dejen rulles ud ca 3 mm tykt og deles i ca 20 stykker. På midten af dejstykkerne lægges en spsk. fyld, dejen foldes til aflange "boller" og lukkes ved at presse en gaffel mod kanten, der bruges evt. æggehvide som "lim".','Prik to huller i oversiden, så dampen kan slippe ud under bagningen, "bollerne" pensles med æggehvide. Kibinai bages i ca 25 min. i ovn ved god varme.']},
{id:'k-kylling-teriyaki',kat:'Kød & fars',navn:'Kylling Teriyaki',foto:'fotos/retter/v7/k-kylling-teriyaki.jpg',tid:30,portioner:3,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Kylling_Teriyaki',
 ing:['1 dl vand','2 spsk Soya','1 dl Teriyaki sauce','2 tsk æblecidereddike','1 spsk majsstivelse','2 spsk brun farin','2 tsk frisk ingefær','4 fed hvidløg, presset','3 kyllingefileter','3 dl ris','300 g edamamebønner','3 forårsløg skåret i skiver'],
 trin:['Skær kyllingen op i små stykker der passer til at putte i munden.','Bland marinaden i en lille skål','Steg kyllingestykkerne i 4 min ved middelhøj varme mens de vendes.','Skrue ned til jævn varme og tilsæt marinaden. Steges i yderligere 10 min']},
{id:'k-mac-and-cheese-med-bacon',kat:'Pasta & nudler',navn:'Makaroni med ostesovs og bacon',foto:'fotos/retter/v7/k-mac-and-cheese-med-bacon.jpg',tid:40,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Mac%26Cheese_med_Bacon',
 ing:['225 g Makaroni (andet rørformet pasta dur også)','3 spsk smør','6 dl mælk','65 g mel','250 g bacontern','0,25 tsk sort peber','1/8 tsk røget paprika','0,5 tsk salt','0,5 tsk sennepspulver','300 g cheddar ost'],
 trin:['Steg baconternen på en lille pande. Gem til senere brug.','Kog pastaen al dente. Skyl med kold vand i et dørslag for at stoppe kogningen. Put pastaen tilbage i gryden. Evt med en spsk smør hvis der går lidt tid inden det bruges for at det ikke skal klæbe sammen.','Varm ovnen op til 190 grader','Smelt smørret i en gryde ved mellem varme. Når smørret er smeltet tilsættes mel, salt, sennepspulver, peber og røget paprika. Rør konstant rundt i 3 minutter.','Tilsæt mælk lidt ad gangen under konstant omrøring med et piskeris. Pisk indtil saucen bliver tykkere (Tager ca. 10-12 minutter)','Fjern fra varmen og tilsæt 2/3 af osten under omrøring indtil det er smeltet','Hæld ostesaucen over pastaen indtil al pastaen er dækket','Put halvdelen af pastaen i bunden af et stort fad. strø halvdelen af den resterende ost oven på. Hæld resten af pastaen oven på ostelaget og drys resten af osten ovenpå.','Fordel baconen jævnt over toppen','Drys en smule røget paprika på toppen','Puttes i ovnen i 25-30 min indtil at toppen bliver en smule brun']},
{id:'k-pulled-pork',kat:'Kød & fars',navn:'Trævlet svinekød (pulled pork)',foto:'fotos/retter/v7/k-pulled-pork.jpg',tid:null,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Pulled_Pork',
 ing:['1 nakkefilet (1,8 - 2 kg)','40 g farin','30 g mild paprika','10 g røget paprika','2 spsk peber','2 spsk salt','2 spsk cayennepeber','2 tsk sennepspulver'],
 trin:['Da stegen skal trække i marinaden og derefter have 12 timer i ovnen skal der planlægges i god tid. Man kan enten sarte om morgenen eller lade den stå natten over ved en lidt lavere temperatur. Tiden styres efter stegetermometer.','Marinaden blandes og gnides ind i kødet. Efter at marinaden er indgnedet puttes køkkenfilm omkring og stegen sættes ind i køleskabet i et par timer.','Kødet puttes i ovnen med stegetermometer. Skal ende med en kernetemperatur på 93-95 grader så er fedtet smeltet ind i kødet. Starter man om morgenen passer en ovntemperatur på 100 grader. Starter man aftenen før sættes den til 100 grader. Så kan man evt øge med 10-20-30 grader i de sidste par timer hvis det går får langsomt.','Serveres med Barbecuesovs og Burgerboller.']},
{id:'k-risotto-klassisk',kat:'Ris, korn & grød',navn:'Risotto, klassisk',foto:'fotos/retter/v7/k-risotto-klassisk.jpg',tid:30,portioner:4,tags:['hurtig'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Risotto',
 ing:['1 spsk olivenolie','2 løg','Salt','400 g risottoris','2 dl hvidvin','8 dl hønsebouillon','70 g smør','120 g parmesanost'],
 trin:['Løg hakkes fint.','Opvarm olien på en pande og tilsæt løg og svits i ca. 3 min.','Tilsæt risottoris og skru ned for varmen. Der røres konstant og risen begynder at stege, og bliver efter 2-3 minutter nærmest gennemsigtig.','Tilsæt hvidvinen under stadig konstant omrøring. Når vinen er kogt ind i risene tilsættes bouillonen lidt af gangen og der røres konstant rundt. Når dette er kogt ind i risen tilsættes endnu lidt bouillon og dette forsættes indtil der ikke er mere bouillon. Lad hver portion bouillon blive absorberet før du tilsættes den næste. Det tager ca. 20 min. Smag efter om risen bliver blød, ellers tilsættes der bare mere væske. Risen skal til sidst være al dente. Blød uden på og med bid inden i. Skal lige netop sidde lidt fast i tænderne','Herefter tages risen af varmen og smør og paramasan blandes i.','Risottoen skal hvile 2 minutter før servering']},
{id:'k-rugbroed',kat:'Bagning & kager',navn:'Rugbrød',foto:'fotos/retter/v7/k-rugbroed.jpg',tid:480,portioner:null,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Rugbr%C3%B8d',
 ing:['150 g surdej','0,5 håndfuld groft salt','9 dl vand','675 g groft rugmel','0,5 kg knækkede rugkerner'],
 trin:['Rør ca. 150 g surdej og en håndfuld groft salt ud i 6½ dl vand. Tilsæt 300g groft rugmel og ½ kg rugkærner og rør grundigt i 10 minutter.','Massen tildækkes med et fugtigt klæde og sættes til hævning i 24 timer. Klædet skal helst holdes konstant fugtigt.','Næste dag tilsættes yderligere en 2,5 dl vand og 375 g rugmel. Dejen røres igen grundigt i 10 minutter. Dejen fyldes i 1 stor, smurt form, men formen må højst fyldes 3/4 op. Den dækkes med et vådt klæde og efterhæver i 5 timer.','Brødene overstænkes med vand, sættes i ovnen og bages ved 180° i 2 timer.','Brødene tages ud af formene, ovnen slukkes, og brødene stilles til langsom afkøling i ovnen indtil næste dag.','Brødene lægges uindpakket i køleskabet et par dage. Derefter pakkes de i plasticposer og opbevares samme sted i op til 3 uger.','Brødene smager bedst efter nogle dage.','Det er vigtigt at sikre sig 150 g dej, hver gang man bager. Ny surdej er svær at lave, og vellykket surdej er sjælden.','Klædet kan holdes fugtigt ved at stille dejfadet i en bradepande med vand og lade et hjørne af klædet suge vand op','Variation: hvis man har svært ved at tygge kernerne kan disse overhældes med ½ l kogende vand ca ½ time før de blandes i dejgen (inkl vedhængende/opsuget vand) hævetiden i anden omgang stiger så til 6-12 timer']},
{id:'k-roedbedeboeffer',kat:'Grønt & vegetar',navn:'Rødbedebøffer',foto:'fotos/retter/v7/k-roedbedeboeffer.jpg',tid:60,portioner:4,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/R%C3%B8dbedeb%C3%B8ffer',
 ing:['3-4 store rødbeder','1-2 dl havregryn','2-4 spsk. hvedemel','1 fed hvidløg','1 fintrevet løg','2 spsk mild paprika','1 spsk stødt koriander','Salt og peber'],
 trin:['Rødbederne skrælles og rives groft på et rivejern.','Herefter tilsættes det revne løg og hvidløg, krydderier, havregryn og mel. Ingredienserne røres sammen med en grydeske eller en håndmikser.','Det er vanskeligt at sige, hvor meget havregryn, der præcis skal anvendes. Tilsæt den nødvendige mængde, indtil du kan mærke, at farsen bliver klistret og hænger godt sammen.','Tilsæt evt. lidt mere krydderi efter eget valg.','Lad farsen hvile en ½ – 1 time.','Form bøfferne med en spiseske eller i hånden, gør dem lidt flade og steg dem ved jævn varme i olie eller på grillen.']},
{id:'k-roedkaal',kat:'Julemad',navn:'Rødkål',foto:'fotos/retter/v7/k-roedkaal.jpg',tid:60,portioner:null,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/R%C3%B8dk%C3%A5l',
 ing:['1000 g rå rødkål','50 g smør (andefedt kan anbefales)','1 dl eddike','2 dl ribssaft','2 spsk sukker','1 tsk salt'],
 trin:['Snit kålen fint og svits den i en gryde med smørret.','Tilsæt eddike, når kålens struktur er faldet lidt sammen.','Kog ved kraftig varme nogle minutter uden låg.','Tilsæt ribssaft og salt og læg låg på gryden.','Kog kålen ved svag varme i ca. 1 time.','Smag til med sukker og evt. mere salt.']},
{id:'k-surkaal-med-poelser-sauerkraut',kat:'Kød & fars',navn:'Surkål med pølser (sauerkraut)',foto:'fotos/retter/v7/k-surkaal-med-poelser-sauerkraut.jpg',tid:null,portioner:null,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Sauerkraut',
 ing:['750 g surkål','500 g kartofler','300 g sprængt svinekam','300 g røget svinebov','4 par knækpælser (gerne fra Strassbourg)','300 g røget bacon','10 enebær','1 løg','1 hvidløg','svinefedt','tør hvidvin','salt og peber'],
 trin:['Surkålen vaskes under rindende vand for at afsalte den. Den blancheres i 1-2 minutter og vandet kasseres. Derefter lægges et lag i bunden af en gryde, og ovenpå lægges hakket løg og hvidløg, kødet skåret i tern, pølserne i skiver samt eventuelt kommenfrøene. Det hele dækkes med et nyt lag surkål og overhældes med tør hvidvin og samme mængde vand.','Retten koges ved middel varme i 1½ time, og derefter smages den til med salt og peber.','Som tilbehør gives kogte kartofler, og til retten kan man enten drikke tør hvidvin eller en god øl.']},
{id:'k-joedekager',kat:'Julebag',navn:'Jødekager',foto:'fotos/retter/v7/k-joedekager.jpg',tid:null,portioner:null,tags:['dansk'],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/J%C3%B8dekager',
 ing:['2 æggeblommer','200 g sukker','250 g smør','330 g mel','0,5 tsk bagepulver','kanel','sukker (evt. Perlesukker)','hakkede mandler'],
 trin:['Hak smørret i stykker.','Bland bagepulver i melet og kom det i skålen, sammen med sukker og æg. Ælt det let sammen.','Strø mel på bordet og ælt dejen, til den er helt jævn.','Stil dejen i køleskab, gerne natten over. (Fryser i 1-2 timer er også OK)','Strø mel på bordet og på kagerullen. Rul dejen ud til 1-2 mm tykkelse. (Kan også rulles til en pølse der efter at have været i køleskabet kan skæres i tynde skiver)','Stik kagerne ud med kageforme eller med et lille glas. Dejen er lettest at arbejde med, når den er kold. Opbevar derfor hele tiden den resterende dej i køleskab.','Kagerne pensles med pisket æg og vendes i perlesukker eller kanelsukker, og pyntes med hele eller hakkede mandler.','Bag dem ved 225 grader C. alm. ovn i 6-8 min.']},
{id:'k-chili-con-carne-klassisk',kat:'Kød & fars',navn:'Chili con carne, klassisk',foto:'fotos/retter/v7/k-chili-con-carne-klassisk.jpg',tid:null,portioner:3,tags:[],kilde:'https://da.wikibooks.org/wiki/WikiKogebogen/Chili_con_Carne%2C_klassisk',
 ing:['500 g hakket oksekød','3 hakkede løg (ca. 600 g løg)','3 dåse hakkede tomater','2 spsk olie','3 fed hvidløg','2 røde peberfrugter i tern','2 spsk tomatpure','1 dåse kidney-bønner','3 hakkede chili (mere hvis man kan lide det hot, mindre hvis man ikke er til det stærke)','1 spsk paprika','1 kanelstang','25 g chokolade','Salt','Peber'],
 trin:['Varm olien i en stor gryde og svits løget i et par minutter.','Tilsæt hvidløg og peberfrugter og svits yderligere et par minutter.','Tilsæt kødet. Brun grundigt og tilsæt resten af ingredienserne.','Lad retten simre i mindst en halv time (gerne længere), smag til og server med Ris, brød eller nachos med ost.']},
{id:'d-krebinet',kat:'Danske klassikere',navn:'Krebinetter med kold kartoffelsalat',foto:'fotos/retter/v9/d-krebinet.jpg',tid:45,portioner:4,tags:['dansk'],
 ing:['600 g hakket svinekød','1 æg','1 dl rasp','3 spsk smør','1 kg kogte kartofler','3 dl creme fraiche','3 spsk mayonnaise','1 bundt radiser','1 bundt purløg','1 tsk salt','1 knsp peber'],
 trin:['Rør creme fraiche, mayonnaise, salt og peber. Vend kartofler i skiver, radiser og purløg i.','Form kødet til 4 flade bøffer, og drys med salt og peber. Vend dem i pisket æg og rasp.','Steg dem i smør ca. 6 minutter på hver side, til de er gennemstegte.','Server med kartoffelsalaten.']},
{id:'d-boeflindstroem',kat:'Danske klassikere',navn:'Bøf Lindstrøm med fritter og rødbeder',foto:'fotos/retter/v9/d-boeflindstroem.jpg',tid:40,portioner:4,tags:['dansk'],
 ing:['500 g hakket oksekød','1 løg','150 g syltede rødbeder','2 spsk kapers','1 æg','3 spsk smør','600 g ovnfritter','1 tsk salt','1 knsp peber'],
 trin:['Bag fritterne i ovnen efter teksten på posen.','Hak løg, kapers og 50 g rødbeder fint.','Rør kødet med salt, æg, løg, rødbeder, kapers og peber. Form 8 små bøffer.','Steg bøfferne i smør ca. 4 minutter på hver side, til de er gennemstegte.','Server med fritter og resten af rødbederne.']},
{id:'d-wienerschnitzel',kat:'Danske klassikere',navn:'Wienerschnitzel med ærter og brasede kartofler',foto:'fotos/retter/v9/d-wienerschnitzel.jpg',tid:50,portioner:4,tags:['dansk'],
 ing:['4 stk kalveschnitzler','2 æg','1 dl hvedemel','2 dl rasp','100 g smør','1 kg kogte kartofler','300 g ærter','1 stk citron','2 spsk kapers','1 tsk salt','1 knsp peber'],
 trin:['Bank schnitzlerne flade, og drys med salt og peber. Vend dem i mel, pisket æg og rasp.','Steg kartoflerne i skiver gyldne i smør på en pande, ca. 15 minutter.','Steg schnitzlerne i rigeligt smør ca. 3 minutter på hver side, til de er gyldne og gennemstegte.','Varm ærterne.','Server med citron og kapers.']},
{id:'d-roedspaette',kat:'Danske klassikere',navn:'Stegt rødspætte med kartofler og citron',foto:'fotos/retter/v9/d-roedspaette.jpg',tid:45,portioner:4,tags:['dansk'],
 ing:['8 stk rødspættefilet','1 dl rugmel','80 g smør','1 kg kartofler','1 stk citron','1 bundt persille','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne i ca. 20 minutter.','Vend fisken i rugmel med salt og peber, og steg den i smør ca. 3 minutter på hver side.','Smelt resten af smørret.','Server med kartofler, smeltet smør, persille og citron.']},
{id:'d-hoensekoedsuppe',kat:'Danske klassikere',navn:'Hønsekødssuppe med melboller',foto:'fotos/retter/v9/d-hoensekoedsuppe.jpg',tid:120,portioner:4,tags:['dansk'],
 ing:['1 kg kyllingelår','3 gulerødder','1 porre','2 stk bouillonterning','2,5 l vand','300 g melboller','1 bundt persille','1 tsk salt','1 knsp peber'],
 trin:['Kog kyllingen i vand med bouillon og salt i 1 time. Skum suppen.','Tag kyllingen op, og pil kødet fra benene.','Skær gulerødder og porre i skiver, og kog dem i suppen i 10 minutter.','Kom melboller og kylling i, og varm det igennem i 8 minutter.','Smag til, og drys med persille.']},
{id:'d-flaeskesteg',kat:'Julemad',navn:'Flæskesteg med brun sovs, brunede kartofler og rødkål',foto:'fotos/retter/v9/d-flaeskesteg.jpg',tid:150,portioner:6,tags:['dansk'],
 ing:['1,5 kg flæskesteg','2 spsk groft salt','4 laurbærblade','5 dl vand','1,5 kg små kartofler','100 g sukker','50 g smør','3 spsk hvedemel','1 dl madlavningsfløde','1 tsk madkulør','1 glas rødkål','1 knsp peber'],
 trin:['Tænd ovnen på 200 grader. Gnid salt ned mellem sværene, stik laurbærblade i, og læg stegen i et fad med vand.','Steg i ca. 1 time og 30 minutter, til kernen er 65–70 grader. Skru op til 250 grader til sidst, hvis sværen ikke er sprød.','Kog kartoflerne, og pil dem. Smelt sukker på en pande, kom smør i, og brun halvdelen af kartoflerne i det. Varm rødkålen.','Hæld skyen i en gryde, og kog den op. Rør melet ud i koldt vand, pisk det i, og kog 5 minutter. Rør fløde og kulør i, og smag til.','Lad stegen hvile 15 minutter, og skær den i skiver.']},
{id:'d-kartoffelsalat',kat:'Danske klassikere',navn:'Kold kartoffelsalat med frikadeller',foto:'fotos/retter/v9/d-kartoffelsalat.jpg',tid:60,portioner:4,tags:['dansk'],
 ing:['1 kg kogte kartofler','3 dl creme fraiche','3 spsk mayonnaise','1 bundt purløg','1 bundt radiser','1 spsk sennep','500 g hakket svinekød','1 løg','1 æg','1 dl mælk','3 spsk hvedemel','3 spsk smør','1 tsk salt','1 knsp peber'],
 trin:['Rør creme fraiche, mayonnaise, sennep, salt og peber sammen. Vend kartofler i skiver, purløg og radiser i. Sæt den koldt.','Rør kød og salt. Rør revet løg, æg, mel, mælk og peber i.','Form frikadeller, og steg dem i smør ca. 6 minutter på hver side, til de er gennemstegte.','Server med kartoffelsalaten.']},
{id:'d-risalamande',kat:'Julemad',navn:'Risalamande med kirsebærsovs',foto:'fotos/retter/v9/d-risalamande.jpg',tid:60,portioner:6,tags:['dansk'],
 ing:['2 dl grødris','1 dl vand','8 dl sødmælk','1 stk vaniljestang','3 spsk sukker','100 g mandler','3 dl piskefløde','1 glas kirsebærsovs'],
 trin:['Kog ris og vand i 2 minutter. Kom mælk og vanilje i, og kog under låg ved svag varme i 45 minutter. Rør jævnligt.','Rør sukkeret i, og sæt grøden koldt.','Smut og hak mandlerne. Gem en hel mandel.','Pisk fløden til skum, og vend den i den kolde grød med mandlerne.','Server med varm kirsebærsovs.']},
{id:'d-aebleskiver',kat:'Julebag',navn:'Æbleskiver',foto:'fotos/retter/v9/d-aebleskiver.jpg',tid:45,portioner:4,tags:['dansk'],
 ing:['3 æg','4 dl kærnemælk','250 g hvedemel','1 tsk natron','1 tsk kardemomme','1 spsk sukker','0,5 tsk salt','75 g smør','1 dl flormelis','1 dl syltetøj'],
 trin:['Del æggene. Pisk blommer, kærnemælk, mel, natron, kardemomme, sukker og salt sammen.','Pisk hviderne stive, og vend dem i dejen.','Smelt lidt smør i hvert hul i en varm æbleskivepande.','Fyld hullerne næsten op, og vend æbleskiverne, når de er gyldne i bunden. Bag dem færdige, ca. 4 minutter.','Server med flormelis og syltetøj.']},
{id:'d-leverpostej',kat:'Danske klassikere',navn:'Leverpostejmad med rødbeder',foto:'fotos/retter/v9/d-leverpostej.jpg',tid:30,portioner:4,tags:['dansk','hurtig'],
 ing:['8 skiver rugbrød','300 g leverpostej','1 glas rødbeder'],
 trin:['Smør leverpostej på rugbrødet.','Server med rødbeder.']},
{id:'d-rejemad',kat:'Danske klassikere',navn:'Rejemad med citron og mayonnaise',foto:'fotos/retter/v9/d-rejemad.jpg',tid:10,portioner:4,tags:['dansk','hurtig'],
 ing:['4 skiver franskbrød','300 g rejer','4 salatblade','4 spsk mayonnaise','1 stk citron','1 bundt dild'],
 trin:['Rist brødet, hvis du vil have det sprødt.','Læg salat og rejer på brødet.','Kom mayonnaise på, og pynt med citron og dild.']},
{id:'d-gullaschmos',kat:'Danske klassikere',navn:'Gullasch med kartoffelmos',foto:'fotos/retter/v9/d-gullaschmos.jpg',tid:120,portioner:4,tags:['dansk'],
 ing:['700 g svinekød i tern','3 løg','2 spsk smør','2 spsk paprika','3 spsk tomatpuré','6 dl vand','2 stk bouillonterning','2 spsk hvedemel','1 kg kartofler','2 dl mælk','30 g smør','1 glas syltede agurker','1 tsk salt','1 knsp peber'],
 trin:['Brun kød og løg i smør i en gryde. Rør mel, paprika og tomatpuré i.','Hæld vand og bouillon ved, og lad det simre under låg i ca. 1 time og 15 minutter, til kødet er mørt.','Kog kartoflerne møre, og mos dem med mælk og smør.','Smag gullaschen til, og server med mos og syltede agurker.']},
{id:'d-oksesteg',kat:'Danske klassikere',navn:'Oksesteg med brun sovs, kartoffelmos og grønt',foto:'fotos/retter/v9/d-oksesteg.jpg',tid:150,portioner:6,tags:['dansk'],
 ing:['1,2 kg oksesteg','2 løg','3 gulerødder','1 broccoli','3 spsk smør','6 dl vand','2 stk bouillonterning','3 spsk hvedemel','1 kg kartofler','2 dl mælk','1 tsk salt','1 knsp peber'],
 trin:['Krydr stegen, og brun den i smør i en gryde.','Kom løg, vand og bouillon ved, og lad den simre under låg i ca. 2 timer, til den er mør.','Kog kartoflerne møre, og mos dem med varm mælk. Kog gulerødder og broccoli i 6 minutter.','Si skyen. Rør melet ud i koldt vand, pisk det i, og kog 5 minutter. Smag til.','Skær stegen i skiver, og server med mos, grønt og sovs.']},
{id:'d-kylling',kat:'Danske klassikere',navn:'Stegt kylling med kartofler og agurkesalat',foto:'fotos/retter/v9/d-kylling.jpg',tid:90,portioner:4,tags:['dansk'],
 ing:['4 stk kyllingelår','2 spsk olie','1 tsk paprika','1 kg små kartofler','30 g smør','1 bundt dild','2 agurker','2 dl creme fraiche','1 spsk eddike','1 tsk sukker','1 tsk salt','1 knsp peber'],
 trin:['Tænd ovnen på 200 grader. Gnid kyllingen med olie, paprika, salt og peber, og steg den i ca. 45 minutter, til saften er klar ved benet.','Kog kartoflerne i ca. 18 minutter, og vend dem i smør og dild.','Skær agurkerne i tynde skiver, og rør dem med creme fraiche, eddike, sukker og salt.','Server det hele sammen.']},
{id:'d-torsksennep',kat:'Danske klassikere',navn:'Kogt torsk med sennepssovs',foto:'fotos/retter/v9/d-torsksennep.jpg',tid:40,portioner:4,tags:['dansk'],
 ing:['800 g torskefilet','1 kg kartofler','40 g smør','3 spsk hvedemel','4 dl mælk','3 spsk sennep','1 glas rødbeder','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne i ca. 20 minutter.','Læg torsken i kogende vand med salt, skru ned, og lad den trække i 8 minutter.','Smelt smørret, rør melet i, og pisk mælken i. Kog i 5 minutter, og rør sennep i.','Server med kartofler, sovs og rødbeder.']},
{id:'d-stegtesild',kat:'Danske klassikere',navn:'Stegte sild med rødløg og kartofler',foto:'fotos/retter/v9/d-stegtesild.jpg',tid:40,portioner:4,tags:['dansk'],
 ing:['8 stk sildefilet','1 dl rugmel','80 g smør','1 rødløg','1 kg kartofler','2 dl creme fraiche','1 bundt dild','2 tomater','1 stk citron','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne i ca. 20 minutter.','Vend sildene i rugmel med salt og peber, og steg dem i smør ca. 3 minutter på hver side.','Rør creme fraiche med dild og salt.','Server med rødløg, kartofler, dressing, tomat og citron.']},
{id:'d-hamburgerryg',kat:'Danske klassikere',navn:'Hamburgerryg med kartofler og rødkål',foto:'fotos/retter/v9/d-hamburgerryg.jpg',tid:90,portioner:4,tags:['dansk'],
 ing:['800 g hamburgerryg','1 kg kartofler','1 bundt dild','30 g smør','1 glas rødkål','1 tsk salt'],
 trin:['Kog hamburgerryggen efter teksten på pakken, ca. 1 time.','Kog kartoflerne i ca. 20 minutter, og vend dem i smør og dild.','Varm rødkålen.','Skær kødet i skiver, og server.']},
{id:'d-hvidkaalssuppe',kat:'Danske klassikere',navn:'Hvidkålssuppe med grøntsager',foto:'fotos/retter/v9/d-hvidkaalssuppe.jpg',tid:60,portioner:4,tags:['dansk'],
 ing:['600 g hvidkål','4 gulerødder','300 g grønne bønner','1 løg','1,5 l vand','2 stk bouillonterning','2 spsk olie','1 tsk salt','1 knsp peber','4 skiver rugbrød'],
 trin:['Svits løget i olie i en gryde.','Kom kål i strimler, gulerødder i skiver og bønner i.','Hæld vand og bouillon ved, og kog i 20 minutter.','Smag til, og server med rugbrød.']},
{id:'d-hindbaersnitter',kat:'Danske klassikere',navn:'Hindbærsnitter',foto:'fotos/retter/v9/d-hindbaersnitter.jpg',tid:75,portioner:12,tags:['dansk'],
 ing:['300 g hvedemel','200 g smør','100 g flormelis','1 æg','200 g hindbærmarmelade','200 g flormelis','3 spsk vand'],
 trin:['Smuldr smør i mel og 100 g flormelis, og saml dejen med ægget. Sæt den koldt i 30 minutter.','Rul dejen ud til to lige store plader.','Bag dem ved 180 grader i ca. 15 minutter, og lad dem køle af.','Læg pladerne sammen med marmelade imellem.','Rør 200 g flormelis med vand til glasur, smør den på, og skær i snitter.']},
{id:'d-klejner',kat:'Julebag',navn:'Klejner',foto:'fotos/retter/v9/d-klejner.jpg',tid:60,portioner:20,tags:['dansk'],
 ing:['500 g hvedemel','100 g sukker','75 g smør','3 æg','3 spsk fløde','1 tsk kardemomme','1 l olie til kogning'],
 trin:['Rør smør og sukker, og rør æg og fløde i.','Ælt mel og kardemomme i, og sæt dejen koldt.','Rul dejen tyndt ud, og skær den i skæve firkanter. Skær en ridse i midten, og træk den ene spids igennem.','Varm olien til 180 grader, og kog klejnerne gyldne, ca. 2 minutter. Gå ikke fra den varme olie.','Læg dem på fedtsugende papir.']},
{id:'d-pebernoedder',kat:'Julebag',navn:'Pebernødder',foto:'fotos/retter/v9/d-pebernoedder.jpg',tid:45,portioner:30,tags:['dansk'],
 ing:['250 g smør','200 g sukker','1 æg','400 g hvedemel','1 tsk kanel','1 tsk kardemomme','0,5 tsk hvid peber','1 tsk bagepulver'],
 trin:['Rør smør og sukker, og rør ægget i.','Ælt mel, krydderier og bagepulver i.','Rul dejen i lange stænger, og skær dem i små stykker. Tril dem til kugler.','Bag ved 190 grader i ca. 10 minutter.']},
{id:'d-romkugler',kat:'Julebag',navn:'Romkugler',foto:'fotos/retter/v9/d-romkugler.jpg',tid:30,portioner:15,tags:['dansk'],
 ing:['300 g kagerester','2 spsk kakao','100 g marcipan','3 spsk hindbærmarmelade','1 tsk romessens','100 g chokoladekrymmel'],
 trin:['Smuldr kagen, og ælt den med kakao, marcipan, marmelade og romessens.','Tril dejen til kugler.','Rul dem i krymmel, og sæt dem koldt.']},
{id:'d-bofsandwich',kat:'Danske klassikere',navn:'Bøfsandwich med brun sovs',foto:'fotos/retter/v9/d-bofsandwich.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['500 g hakket oksekød','4 stk burgerboller','2 løg','4 spsk ristede løg','1 glas rødbeder','1 glas syltede agurker','4 dl vand','1 stk bouillonterning','3 spsk hvedemel','3 spsk smør','1 tsk madkulør','1 tsk salt'],
 trin:['Form 4 bøffer, og steg dem i smør ca. 4 minutter på hver side, til de er gennemstegte. Steg løgene bløde.','Rør melet i fedtet, pisk vand og bouillon i, og kog 5 minutter. Kom kulør i.','Varm bollerne, og læg bøf, bløde løg, rødbeder og agurker i.','Hæld sovsen over, og drys med ristede løg.']},
{id:'d-poelserkartoffelsalat',kat:'Danske klassikere',navn:'Pølser med kold kartoffelsalat',foto:'fotos/retter/v9/d-poelserkartoffelsalat.jpg',tid:30,portioner:4,tags:['dansk','hurtig'],
 ing:['8 stk pølser','1 kg kogte kartofler','3 dl creme fraiche','3 spsk mayonnaise','1 spsk sennep','1 bundt purløg','1 løg','1 tsk salt','1 knsp peber'],
 trin:['Rør creme fraiche, mayonnaise, sennep, salt og peber.','Vend kartofler i skiver, hakket løg og purløg i.','Steg eller grill pølserne, til de er gennemvarme.','Server sammen.']},
{id:'d-fastelavnsboller',kat:'Danske klassikere',navn:'Fastelavnsboller',foto:'fotos/retter/v9/d-fastelavnsboller.jpg',tid:120,portioner:12,tags:['dansk'],
 ing:['500 g hvedemel','50 g gær','2 dl mælk','125 g smør','2 æg','50 g sukker','1 tsk kardemomme','0,5 tsk salt','3 dl kagecreme','150 g flormelis','2 spsk kakao','3 spsk vand'],
 trin:['Lun mælken, og rør gæren ud i den. Ælt smør, æg, sukker, kardemomme, salt og mel i. Hæv i 45 minutter.','Rul dejen ud, og skær 12 firkanter. Læg en klat kagecreme på hver, saml hjørnerne, og vend bollerne med samlingen nedad.','Efterhæv i 20 minutter.','Bag ved 200 grader i ca. 12 minutter.','Rør flormelis, kakao og vand til glasur, og smør den på.']},
{id:'d-snobroed',kat:'Danske klassikere',navn:'Snobrød',foto:'fotos/retter/v9/d-snobroed.jpg',tid:60,portioner:8,tags:['dansk'],
 ing:['500 g hvedemel','25 g gær','3 dl vand','1 spsk sukker','1 tsk salt','2 spsk olie'],
 trin:['Rør gæren ud i lunt vand. Ælt resten i, og lad dejen hæve i 30 minutter.','Rul dejen i pølser, og sno dem om rene pinde.','Bag dem over gløder, til de er gyldne og slipper pinden, ca. 10 minutter.']},
{id:'d-floedekartofler',kat:'Danske klassikere',navn:'Flødekartofler',foto:'fotos/retter/v9/d-floedekartofler.jpg',tid:80,portioner:4,tags:['dansk'],
 ing:['1 kg kartofler','3 dl madlavningsfløde','2 dl mælk','2 fed hvidløg','1 tsk salt','1 knsp peber','1 knsp muskatnød'],
 trin:['Tænd ovnen på 200 grader. Skær kartoflerne i tynde skiver.','Kog fløde, mælk, hvidløg, salt, peber og muskatnød op.','Læg kartoflerne i et fad, og hæld fløden over.','Bag i ca. 1 time, til de er møre og gyldne.']},
{id:'d-kalvefrikasse',kat:'Danske klassikere',navn:'Kalvefrikassé',foto:'fotos/retter/v9/d-kalvefrikasse.jpg',tid:100,portioner:4,tags:['dansk'],
 ing:['700 g kalvekød i tern','4 gulerødder','200 g ærter','1 kg kartofler','1 l vand','2 stk bouillonterning','40 g smør','4 spsk hvedemel','1 dl madlavningsfløde','1 bundt persille','1 tsk salt'],
 trin:['Kog kødet i vand med bouillon i ca. 1 time. Skum suppen.','Kom gulerødder i skiver i, og kog 10 minutter. Si, og gem suppen.','Smelt smørret, rør melet i, og pisk 6 dl suppe i. Kog i 5 minutter, og rør fløden i.','Vend kød, gulerødder og ærter i. Kog kartoflerne imens.','Drys med persille, og server.']},
{id:'d-sammenkogt',kat:'Danske klassikere',navn:'Gryderet med oksekød, gulerødder og kartofler',foto:'fotos/retter/v9/d-sammenkogt.jpg',tid:120,portioner:4,tags:['dansk'],
 ing:['700 g oksekød i tern','4 gulerødder','800 g kartofler','2 løg','3 spsk smør','8 dl vand','2 stk bouillonterning','3 spsk tomatpuré','2 laurbærblade','1 tsk salt','1 knsp peber'],
 trin:['Brun kød og løg i smør i en gryde. Rør tomatpuré i.','Hæld vand og bouillon ved, kom laurbærblade i, og lad det simre i ca. 1 time og 15 minutter.','Kom gulerødder og kartofler i tern i, og kog 20 minutter mere.','Smag til med salt og peber.']},
{id:'d-paneretsvin',kat:'Danske klassikere',navn:'Paneret kotelet med kartofler, kål og champignonsovs',foto:'fotos/retter/v9/d-paneretsvin.jpg',tid:40,portioner:4,tags:['dansk'],
 ing:['4 stk svinekoteletter','2 æg','2 dl rasp','4 spsk smør','1 kg små kartofler','400 g hvidkål','250 g champignon','2 dl madlavningsfløde','1 bundt dild','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne i ca. 18 minutter, og vend dem i lidt smør og dild.','Steg hvidkålen i strimler mør i smør, ca. 10 minutter.','Steg champignon i skiver, hæld fløden ved, og kog i 5 minutter. Smag til.','Krydr koteletterne, vend dem i pisket æg og rasp, og steg dem i smør ca. 5 minutter på hver side, til de er gennemstegte.','Server det hele sammen.']},
{id:'d-kartoffelpostej',kat:'Danske klassikere',navn:'Hasselbagte kartofler',foto:'fotos/retter/v9/d-kartoffelpostej.jpg',tid:60,portioner:4,tags:['dansk'],
 ing:['1 kg kartofler','50 g smør','3 spsk rasp','1 tsk salt','1 knsp peber'],
 trin:['Tænd ovnen på 220 grader. Skær tætte snit næsten ned gennem kartoflerne.','Pensl med smeltet smør, og drys med salt og peber.','Bag i 30 minutter, drys rasp på, og bag 20 minutter mere.']},
{id:'d-kalvelever',kat:'Danske klassikere',navn:'Stegt lever med bløde løg og kartoffelmos',foto:'fotos/retter/v9/d-kalvelever.jpg',tid:35,portioner:4,tags:['dansk'],
 ing:['600 g lever i skiver','3 løg','1 dl hvedemel','4 spsk smør','3 dl vand','1 stk bouillonterning','1 kg kartofler','2 dl mælk','1 tsk salt','1 knsp peber'],
 trin:['Kog kartoflerne møre, og mos dem med varm mælk og lidt smør.','Steg løg i skiver bløde og gyldne i smør. Tag dem op.','Vend leveren i mel med salt og peber, og steg den ca. 3 minutter på hver side, til den er gennemstegt.','Kom vand og bouillon på panden, og kog sovsen i 3 minutter.','Server med løg, sovs og mos.']},
{id:'d-fiskesuppe',kat:'Danske klassikere',navn:'Fiskesuppe med fløde',foto:'fotos/retter/v9/d-fiskesuppe.jpg',tid:40,portioner:4,tags:['dansk'],
 ing:['500 g torskefilet','200 g rejer','1 porre','3 gulerødder','500 g kartofler','1 l vand','2 stk fiskebouillon','2 dl madlavningsfløde','2 spsk smør','1 bundt dild','1 tsk salt'],
 trin:['Svits porre og gulerødder i smør.','Kom kartofler i tern, vand og bouillon i, og kog i 15 minutter.','Kom fisk i stykker i, og lad den trække i 5 minutter.','Rør fløde og rejer i, smag til, og drys med dild.']},
{id:'d-aeblegroed',kat:'Danske klassikere',navn:'Æblegrød med fløde',foto:'fotos/retter/v9/d-aeblegroed.jpg',tid:30,portioner:4,tags:['dansk'],
 ing:['1 kg æbler','80 g sukker','1 dl vand','1 tsk vaniljesukker','2 dl fløde'],
 trin:['Skræl æblerne, og skær dem i stykker.','Kog dem møre med vand, ca. 15 minutter.','Rør sukker og vaniljesukker i.','Server med fløde.']},
{id:'d-rabarbergroed',kat:'Danske klassikere',navn:'Rabarbergrød med fløde',foto:'fotos/retter/v9/d-rabarbergroed.jpg',tid:30,portioner:4,tags:['dansk'],
 ing:['800 g rabarber','150 g sukker','1 dl vand','2 spsk kartoffelmel','2 dl fløde'],
 trin:['Skær rabarberne i stykker, og kog dem med vand og sukker i 10 minutter.','Rør kartoffelmelet ud i lidt koldt vand.','Tag gryden af varmen, og rør det i.','Køl grøden af, og server med fløde.']},
{id:'bg-franskbroed',kat:'Bagning & kager',navn:'Franskbrød',foto:'fotos/retter/v9/bg-franskbroed.jpg',tid:120,portioner:1,tags:[],
 ing:['500 g hvedemel','25 g gær','3 dl vand','1 spsk sukker','1 tsk salt','2 spsk olie'],
 trin:['Rør gæren ud i lunt vand. Ælt resten i til en smidig dej.','Hæv i 45 minutter.','Form et brød, læg det i en smurt form, og efterhæv i 30 minutter.','Bag ved 200 grader i ca. 35 minutter.']},
{id:'bg-rundstykker',kat:'Bagning & kager',navn:'Rundstykker med birkes',foto:'fotos/retter/v9/bg-rundstykker.jpg',tid:120,portioner:12,tags:[],
 ing:['500 g hvedemel','50 g gær','3 dl mælk','50 g smør','1 tsk sukker','1 tsk salt','1 æg','3 spsk birkes'],
 trin:['Lun mælk og smør, og rør gæren ud i det.','Ælt sukker, salt og mel i. Hæv i 40 minutter.','Form 12 rundstykker, og efterhæv i 20 minutter.','Pensl med æg, og drys med birkes.','Bag ved 220 grader i ca. 12 minutter.']},
{id:'bg-boller',kat:'Bagning & kager',navn:'Bløde fødselsdagsboller',foto:'fotos/retter/v9/bg-boller.jpg',tid:100,portioner:16,tags:['dansk'],
 ing:['600 g hvedemel','50 g gær','3 dl mælk','100 g smør','1 æg','50 g sukker','1 tsk kardemomme','1 tsk salt'],
 trin:['Lun mælk og smør, og rør gæren ud i det.','Ælt æg, sukker, kardemomme, salt og mel i. Hæv i 45 minutter.','Form 16 boller, og efterhæv i 20 minutter.','Pensl med mælk, og bag ved 220 grader i ca. 10 minutter.']},
{id:'bg-teboller',kat:'Bagning & kager',navn:'Teboller med rosiner',foto:'fotos/retter/v9/bg-teboller.jpg',tid:100,portioner:12,tags:['dansk'],
 ing:['500 g hvedemel','50 g gær','3 dl mælk','75 g smør','1 æg','3 spsk sukker','150 g rosiner','1 tsk kardemomme','0,5 tsk salt'],
 trin:['Lun mælk og smør, og rør gæren ud i det.','Ælt æg, sukker, kardemomme, salt, rosiner og mel i. Hæv i 45 minutter.','Form boller, og efterhæv i 20 minutter.','Bag ved 210 grader i ca. 12 minutter.']},
{id:'bg-foccacia',kat:'Bagning & kager',navn:'Focaccia',foto:'fotos/retter/v9/bg-foccacia.jpg',tid:120,portioner:8,tags:[],
 ing:['500 g hvedemel','25 g gær','3,5 dl vand','1 dl olivenolie','2 tsk salt','1 spsk rosmarin'],
 trin:['Rør gæren ud i lunt vand. Rør mel, 1 tsk salt og halvdelen af olien i. Hæv i 1 time.','Pres dejen ud i en smurt form, og lav huller med fingrene.','Hæld resten af olien over, og drys med rosmarin og salt. Efterhæv i 20 minutter.','Bag ved 220 grader i ca. 22 minutter.']},
{id:'bg-pita',kat:'Bagning & kager',navn:'Hjemmelavede pitabrød',foto:'fotos/retter/v9/bg-pita.jpg',tid:80,portioner:8,tags:[],
 ing:['500 g hvedemel','25 g gær','3 dl vand','1 tsk sukker','1 tsk salt','2 spsk olie'],
 trin:['Rør gæren ud i lunt vand. Ælt resten i, og hæv i 45 minutter.','Del dejen i 8, og rul flade brød.','Bag ved 250 grader i ca. 6 minutter, til de puster op.']},
{id:'bg-poelsehorn',kat:'Bagning & kager',navn:'Pølsehorn',foto:'fotos/retter/v9/bg-poelsehorn.jpg',tid:90,portioner:16,tags:['dansk'],
 ing:['500 g hvedemel','50 g gær','2,5 dl mælk','75 g smør','1 tsk sukker','1 tsk salt','16 cocktailpølser','1 æg'],
 trin:['Lun mælk og smør, og rør gæren ud i det. Ælt sukker, salt og mel i. Hæv i 30 minutter.','Rul dejen ud til to cirkler, og skær hver i 8 trekanter.','Rul en pølse ind i hver.','Pensl med æg, og bag ved 220 grader i ca. 12 minutter.']},
{id:'bg-chokoladekage',kat:'Bagning & kager',navn:'Chokoladekage i bradepande',foto:'fotos/retter/v9/bg-chokoladekage.jpg',tid:60,portioner:12,tags:[],
 ing:['250 g smør','300 g sukker','4 æg','3 dl mælk','300 g hvedemel','6 spsk kakao','2 tsk bagepulver','200 g flormelis','3 spsk kakao','4 spsk vand'],
 trin:['Smelt smørret. Pisk æg og sukker, og rør smør og mælk i.','Vend mel, 6 spsk kakao og bagepulver i.','Bag i en smurt bradepande ved 180 grader i ca. 30 minutter.','Rør flormelis, 3 spsk kakao og vand til glasur, og smør den på den kolde kage.']},
{id:'bg-sandkage',kat:'Bagning & kager',navn:'Sandkage',foto:'fotos/retter/v9/bg-sandkage.jpg',tid:75,portioner:10,tags:['dansk'],
 ing:['250 g smør','250 g sukker','4 æg','250 g hvedemel','1 tsk bagepulver','1 tsk vaniljesukker'],
 trin:['Pisk blødt smør og sukker, og pisk æggene i ét ad gangen.','Vend mel, bagepulver og vaniljesukker i.','Bag i en smurt form ved 175 grader i ca. 55 minutter. Stik i kagen – pinden skal være ren.']},
{id:'bg-marmorkage',kat:'Bagning & kager',navn:'Marmorkage',foto:'fotos/retter/v9/bg-marmorkage.jpg',tid:75,portioner:10,tags:[],
 ing:['250 g smør','250 g sukker','4 æg','250 g hvedemel','1 tsk bagepulver','3 spsk kakao','3 spsk mælk'],
 trin:['Pisk blødt smør og sukker, og pisk æggene i.','Vend mel og bagepulver i.','Tag en tredjedel af dejen fra, og rør kakao og mælk i.','Læg dejene i lag i en form, og rør let rundt med en gaffel.','Bag ved 175 grader i ca. 55 minutter.']},
{id:'bg-citronkage',kat:'Bagning & kager',navn:'Citronkage med glasur',foto:'fotos/retter/v9/bg-citronkage.jpg',tid:70,portioner:10,tags:[],
 ing:['200 g smør','200 g sukker','4 æg','250 g hvedemel','2 tsk bagepulver','2 stk citron','200 g flormelis'],
 trin:['Pisk blødt smør, sukker og reven citronskal, og pisk æggene i.','Vend mel, bagepulver og saften fra 1 citron i.','Bag ved 175 grader i ca. 50 minutter.','Rør flormelis med lidt citronsaft, og smør glasuren på den kolde kage.']},
{id:'bg-chokomuffins',kat:'Bagning & kager',navn:'Chokolademuffins',foto:'fotos/retter/v9/bg-chokomuffins.jpg',tid:40,portioner:12,tags:[],
 ing:['125 g smør','200 g sukker','2 æg','2 dl mælk','250 g hvedemel','4 spsk kakao','2 tsk bagepulver','100 g mørk chokolade'],
 trin:['Smelt smørret. Pisk æg og sukker, og rør smør og mælk i.','Vend mel, kakao, bagepulver og hakket chokolade i.','Fyld i forme, og bag ved 190 grader i ca. 20 minutter.']},
{id:'bg-aebletaerte',kat:'Bagning & kager',navn:'Æbletærte',foto:'fotos/retter/v9/bg-aebletaerte.jpg',tid:75,portioner:8,tags:[],
 ing:['250 g hvedemel','150 g smør','75 g sukker','1 æg','5 æbler','3 spsk sukker','1 tsk kanel'],
 trin:['Smuldr smør i mel og 75 g sukker, og saml med ægget. Sæt koldt i 30 minutter.','Tryk dejen ud i en tærteform.','Læg æblebåde på, og drys med sukker og kanel.','Bag ved 190 grader i ca. 40 minutter.']},
{id:'bg-rabarberkage',kat:'Bagning & kager',navn:'Rabarberkage',foto:'fotos/retter/v9/bg-rabarberkage.jpg',tid:60,portioner:10,tags:['dansk'],
 ing:['300 g rabarber','150 g smør','200 g sukker','3 æg','200 g hvedemel','1 tsk bagepulver','1 tsk vaniljesukker'],
 trin:['Pisk blødt smør og sukker, og pisk æggene i.','Vend mel, bagepulver og vaniljesukker i.','Kom dejen i en smurt form, og læg rabarber i stykker på.','Bag ved 180 grader i ca. 45 minutter.']},
{id:'bg-cheesecake',kat:'Bagning & kager',navn:'Bagt ostekage',foto:'fotos/retter/v9/bg-cheesecake.jpg',tid:90,portioner:10,tags:[],
 ing:['200 g digestivekiks','100 g smør','600 g flødeost','150 g sukker','3 æg','2 dl creme fraiche','1 tsk vaniljesukker'],
 trin:['Knus kiksene, bland med smeltet smør, og tryk det ud i en springform.','Rør flødeost og sukker, og rør æg, creme fraiche og vaniljesukker i.','Hæld fyldet i, og bag ved 150 grader i ca. 60 minutter.','Lad kagen køle helt af.']},
{id:'bg-blondie',kat:'Bagning & kager',navn:'Lyse brownies med hvid chokolade (blondies)',foto:'fotos/retter/v9/bg-blondie.jpg',tid:45,portioner:12,tags:[],
 ing:['150 g smør','250 g brun farin','2 æg','200 g hvedemel','150 g hvid chokolade','1 tsk vaniljesukker','1 knsp salt'],
 trin:['Smelt smørret, og rør farin i. Rør æggene i.','Vend mel, vaniljesukker, salt og hakket chokolade i.','Bag i en form ved 180 grader i ca. 25 minutter.']},
{id:'bg-havrekager',kat:'Bagning & kager',navn:'Havrekager',foto:'fotos/retter/v9/bg-havrekager.jpg',tid:35,portioner:20,tags:[],
 ing:['150 g smør','150 g sukker','1 æg','200 g havregryn','100 g hvedemel','1 tsk bagepulver'],
 trin:['Rør smør og sukker, og rør ægget i.','Rør havregryn, mel og bagepulver i.','Sæt små klatter på bagepapir.','Bag ved 190 grader i ca. 10 minutter.']},
{id:'bg-finskbroed',kat:'Bagning & kager',navn:'Finskbrød',foto:'fotos/retter/v9/bg-finskbroed.jpg',tid:40,portioner:20,tags:['dansk'],
 ing:['300 g hvedemel','200 g smør','100 g sukker','1 æg','50 g hakkede mandler','3 spsk perlesukker'],
 trin:['Ælt mel, smør og sukker sammen.','Rul dejen i stænger, pensl med æg, og drys med mandler og perlesukker.','Skær i stykker.','Bag ved 190 grader i ca. 10 minutter.']},
{id:'bg-marengs',kat:'Bagning & kager',navn:'Marengs',foto:'fotos/retter/v9/bg-marengs.jpg',tid:100,portioner:20,tags:[],
 ing:['4 æggehvider','240 g sukker','1 tsk eddike'],
 trin:['Pisk hviderne stive. Pisk sukkeret i lidt ad gangen, og pisk eddiken i.','Sæt toppe på bagepapir.','Bag ved 100 grader i ca. 90 minutter.']},
{id:'bg-kokosmakroner',kat:'Julebag',navn:'Kokosmakroner',foto:'fotos/retter/v9/bg-kokosmakroner.jpg',tid:30,portioner:20,tags:['dansk'],
 ing:['3 æggehvider','200 g sukker','250 g kokosmel','1 tsk vaniljesukker'],
 trin:['Rør alt sammen i en gryde, og varm det, til det er lunt.','Sæt toppe på bagepapir.','Bag ved 180 grader i ca. 12 minutter.']},
{id:'bg-muslibarer',kat:'Bagning & kager',navn:'Müslibarer',foto:'fotos/retter/v9/bg-muslibarer.jpg',tid:40,portioner:12,tags:[],
 ing:['200 g havregryn','100 g nødder','100 g rosiner','100 g honning','75 g smør','50 g brun farin'],
 trin:['Smelt smør, honning og farin.','Rør havregryn, hakkede nødder og rosiner i.','Tryk det ud i en form, og bag ved 170 grader i ca. 25 minutter.','Lad det køle af, og skær i barer.']},
{id:'bg-knaekbroed',kat:'Bagning & kager',navn:'Knækbrød med kerner',foto:'fotos/retter/v9/bg-knaekbroed.jpg',tid:60,portioner:20,tags:[],
 ing:['2 dl havregryn','1 dl solsikkekerner','1 dl hørfrø','1 dl sesamfrø','3 dl hvedemel','1 dl olie','2 dl vand','1 tsk bagepulver','1 tsk salt'],
 trin:['Rør alt sammen til en dej.','Rul dejen tyndt ud mellem to stykker bagepapir, og skær den i firkanter.','Bag ved 200 grader i ca. 18 minutter.']},
{id:'bg-hotdogbroed',kat:'Bagning & kager',navn:'Hotdogbrød',foto:'fotos/retter/v9/bg-hotdogbroed.jpg',tid:110,portioner:12,tags:[],
 ing:['600 g hvedemel','50 g gær','3 dl mælk','75 g smør','1 spsk sukker','1 tsk salt','1 æg'],
 trin:['Lun mælk og smør, og rør gæren ud i det. Ælt sukker, salt og mel i. Hæv i 45 minutter.','Form 12 aflange brød, og efterhæv i 25 minutter.','Pensl med æg, og bag ved 220 grader i ca. 10 minutter.']},
{id:'bg-vandbakkelser',kat:'Bagning & kager',navn:'Vandbakkelser med flødeskum',foto:'fotos/retter/v9/bg-vandbakkelser.jpg',tid:70,portioner:16,tags:['dansk'],
 ing:['100 g smør','2 dl vand','125 g hvedemel','3 æg','3 dl piskefløde','2 spsk flormelis'],
 trin:['Kog smør og vand op. Rør melet i, til dejen slipper gryden.','Lad den køle lidt, og rør æggene i ét ad gangen.','Sæt klatter på bagepapir, og bag ved 200 grader i ca. 25 minutter. Åbn ikke ovnen.','Skær dem op, og fyld med flødeskum. Drys med flormelis.']},
{id:'bg-fragilite',kat:'Bagning & kager',navn:'Jordbærtærte',foto:'fotos/retter/v9/bg-fragilite.jpg',tid:75,portioner:8,tags:['dansk'],
 ing:['200 g hvedemel','125 g smør','60 g sukker','1 æg','3 dl kagecreme','500 g jordbær','1 pose tortegelé'],
 trin:['Smuldr smør i mel og sukker, og saml med ægget. Sæt koldt i 30 minutter.','Tryk dejen ud i en tærteform, og bag ved 190 grader i ca. 20 minutter. Køl af.','Fyld med kagecreme, og læg jordbær på.','Kom tortegelé over efter teksten på posen.']},
{id:'bg-noeddekage',kat:'Bagning & kager',navn:'Nøddekage',foto:'fotos/retter/v9/bg-noeddekage.jpg',tid:60,portioner:10,tags:[],
 ing:['150 g smør','200 g sukker','3 æg','200 g hvedemel','2 tsk bagepulver','150 g hakkede valnødder','1 dl mælk'],
 trin:['Pisk blødt smør og sukker, og pisk æggene i.','Vend mel, bagepulver, nødder og mælk i.','Bag i en smurt form ved 175 grader i ca. 45 minutter.']},
{id:'d-lagkage',kat:'Bagning & kager',navn:'Lagkage med bær og flødeskum',foto:'fotos/retter/v9/d-lagkage.jpg',tid:90,portioner:10,tags:['dansk'],
 ing:['3 lagkagebunde','5 dl piskefløde','3 dl kagecreme','300 g jordbær','3 spsk syltetøj','2 spsk flormelis'],
 trin:['Pisk fløden til skum med flormelis.','Læg den første bund på et fad, og smør syltetøj og kagecreme på.','Læg næste bund på med flødeskum og bær. Læg den sidste bund på.','Pynt med flødeskum og bær.']},
{id:'bg-banankage',kat:'Bagning & kager',navn:'Banankage',foto:'fotos/retter/v9/bg-banankage.jpg',tid:70,portioner:10,tags:[],
 ing:['125 g smør','150 g sukker','2 æg','3 modne bananer','225 g hvedemel','2 tsk bagepulver','1 tsk kanel'],
 trin:['Pisk blødt smør og sukker, og pisk æggene i.','Rør mosede bananer i, og vend mel, bagepulver og kanel i.','Bag i en smurt form ved 175 grader i ca. 50 minutter.']},
{id:'bg-kanelstang',kat:'Bagning & kager',navn:'Kanelstang',foto:'fotos/retter/v9/bg-kanelstang.jpg',tid:120,portioner:10,tags:['dansk'],
 ing:['500 g hvedemel','50 g gær','2,5 dl mælk','75 g smør','1 æg','50 g sukker','125 g blødt smør','125 g brun farin','1 spsk kanel','100 g flormelis'],
 trin:['Lun mælk og 75 g smør, og rør gæren ud i det. Ælt æg, sukker og mel i. Hæv i 45 minutter.','Rul dejen ud, og smør blødt smør, farin og kanel på.','Fold dejen sammen til to stænger, og klip hakker i. Efterhæv i 20 minutter.','Bag ved 200 grader i ca. 20 minutter. Pynt med glasur af flormelis og lidt vand.']},
{id:'bg-grovboller',kat:'Bagning & kager',navn:'Grovboller med rugmel',foto:'fotos/retter/v9/bg-grovboller.jpg',tid:100,portioner:14,tags:['dansk'],
 ing:['400 g hvedemel','200 g rugmel','25 g gær','4 dl vand','1 spsk honning','2 spsk olie','1 tsk salt','3 spsk solsikkekerner'],
 trin:['Rør gæren ud i lunt vand. Rør honning, olie, salt og mel i.','Hæv i 45 minutter.','Sæt 14 boller på bagepapir med en ske, og drys med kerner. Efterhæv i 20 minutter.','Bag ved 220 grader i ca. 15 minutter.']}
];

// ---------- Bid 1: Pasta & nudler (fra ejerens liste nr. 3–45) ----------
STD_OPSKRIFTER.push(...[
{id:'p-pesto-kylling',kat:'Pasta & nudler',navn:'Pasta med pesto og kylling',foto:'fotos/retter/pasta/pestokylling.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','400 g kyllingebryst','1 spsk olie','1 glas grøn pesto','200 g cherrytomater','50 g revet parmesan','1 tsk salt'],
 trin:['Kog pastaen efter pakken.','Skær kyllingen i tern, og steg den gennem i olie. Drys med salt.','Halvér tomaterne.','Vend pasta, kylling, pesto og tomater sammen.','Drys med parmesan.']},
{id:'p-vegetarlasagne',kat:'Pasta & nudler',navn:'Vegetarlasagne med spinat',foto:'fotos/retter/pasta/vegelasagne.jpg',tid:75,portioner:4,tags:['vegetar'],
 ing:['450 g frossen spinat','2 dåser hakkede tomater','1 løg','2 fed hvidløg','2 gulerødder','1 spsk olie','250 g ricotta','250 g lasagneplader','150 g revet mozzarella','1 tsk salt','1 knsp peber'],
 trin:['Tø spinaten op, og pres vandet ud.','Svits hakket løg, hvidløg og revne gulerødder i olie. Kom tomaterne i, og kog 10 minutter. Smag til.','Rør spinat og ricotta sammen med lidt salt.','Læg lag i et fad: tomatsovs, plader, spinat. Gentag, og slut med tomatsovs.','Drys osten over, og bag ved 200 °C i ca. 35 minutter.']},
{id:'p-lakselasagne',kat:'Pasta & nudler',navn:'Lakselasagne',foto:'fotos/retter/v3/p-lakselasagne.jpg',tid:70,portioner:4,tags:[],
 ing:['400 g laks','450 g frossen spinat','50 g smør','4 spsk hvedemel','8 dl mælk','1 stk citron','250 g lasagneplader','100 g revet ost','1 tsk salt','1 knsp peber'],
 trin:['Tø spinaten op, og pres vandet ud. Skær laksen i tern.','Lav hvid sovs: Smelt smør, rør mel i, og pisk mælken i. Kog 3 minutter. Smag til med salt, peber og revet citronskal.','Læg lag i et fad: sovs, plader, laks og spinat. Gentag, og slut med sovs.','Drys osten over.','Bag ved 200 °C i ca. 35 minutter.']},
{id:'p-mac-and-cheese',kat:'Pasta & nudler',navn:'Makaroni med ostesovs',foto:'fotos/retter/pasta/macncheese.jpg',tid:30,portioner:4,tags:['vegetar'],
 ing:['400 g makaroni','40 g smør','3 spsk hvedemel','6 dl mælk','200 g revet cheddar','1 tsk sennep','1 tsk salt'],
 trin:['Kog makaronierne efter pakken.','Smelt smørret, rør melet i, og pisk mælken i lidt ad gangen. Kog 3 minutter.','Rør ost og sennep i, til osten er smeltet. Smag til med salt.','Vend makaronierne i ostesovsen.','Kom det evt. i et fad med ekstra ost, og gratinér 10 minutter ved 220 °C.']},
{id:'p-alfredo-kylling',kat:'Pasta & nudler',navn:'Pasta Alfredo med kylling',foto:'fotos/retter/pasta/alfredo.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['400 g fettuccine','400 g kyllingebryst','1 spsk olie','2 fed hvidløg','30 g smør','2,5 dl madlavningsfløde','75 g revet parmesan','1 tsk salt','1 knsp peber'],
 trin:['Kog pastaen efter pakken.','Steg kyllingen i strimler i olie, og drys med salt.','Smelt smør i en gryde, og svits hvidløg kort.','Kom fløde og parmesan i, og rør til sovsen er jævn.','Vend pasta og kylling i sovsen, og smag til med peber.']},
{id:'p-arrabbiata',kat:'Pasta & nudler',navn:'Penne arrabbiata',foto:'fotos/retter/pasta/arrabbiata.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g penne','3 fed hvidløg','2 spsk olie','1 tsk chiliflager','2 dåser hakkede tomater','1 tsk salt','25 g revet parmesan'],
 trin:['Kog pastaen efter pakken.','Svits hakket hvidløg og chili i olie et minut.','Kom tomaterne i, og lad sovsen simre 10 minutter. Smag til med salt.','Vend pastaen i sovsen.','Server med parmesan.']},
{id:'p-tun-tomat',kat:'Pasta & nudler',navn:'Pasta med tun og tomat',foto:'fotos/retter/pasta/tunpasta.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','1 løg','1 spsk olie','2 dåser hakkede tomater','2 dåser tun i vand','1 tsk oregano','1 tsk salt'],
 trin:['Kog pastaen efter pakken.','Svits hakket løg i olie.','Kom tomater og oregano i, og kog 8 minutter.','Rør den afdryppede tun i, og varm igennem. Smag til med salt.','Vend pastaen i sovsen.']},
{id:'p-tortellini-floede',kat:'Pasta & nudler',navn:'Tortellini i flødesovs',foto:'fotos/retter/pasta/tortellini.jpg',tid:15,portioner:4,tags:['hurtig'],
 ing:['500 g tortellini','100 g skinke','1 spsk smør','2,5 dl madlavningsfløde','50 g revet parmesan','200 g frosne ærter','1 knsp peber'],
 trin:['Kog tortellinien efter pakken. Kom ærterne i de sidste 2 minutter.','Steg skinken i strimler i smør.','Hæld fløde og parmesan på, og lad det simre 2 minutter.','Vend tortellini og ærter i sovsen.','Drys med peber.']},
{id:'p-ravioli-ricotta',kat:'Pasta & nudler',navn:'Ravioli med ricotta og spinat',foto:'fotos/retter/pasta/ravioli.jpg',tid:15,portioner:4,tags:['vegetar','hurtig'],
 ing:['500 g ravioli med ricotta og spinat','50 g smør','1 fed hvidløg','100 g frisk spinat','50 g revet parmesan','1 knsp peber'],
 trin:['Kog raviolien efter pakken.','Smelt smørret på en pande, og svits hvidløg kort.','Kom spinaten på, og lad den falde sammen.','Vend raviolien i smørret.','Drys med parmesan og peber.']},
{id:'p-onepot-chorizo',kat:'Pasta & nudler',navn:'One-pot pasta med chorizo',foto:'fotos/retter/v3/p-onepot-chorizo.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','150 g chorizo','1 løg','2 fed hvidløg','1 dåse hakkede tomater','8 dl vand','1 stk bouillonterning','100 g frisk spinat','1 tsk salt'],
 trin:['Skær chorizo i skiver, og steg den i en stor gryde.','Kom hakket løg og hvidløg i, og steg et minut.','Tilsæt pasta, tomater, vand og bouillon. Kog under låg i ca. 12 minutter, og rør tit.','Når pastaen er mør, og væden er næsten væk, så rør spinaten i.','Smag til med salt.']},
{id:'p-onepot-kylling-svampe',kat:'Pasta & nudler',navn:'One-pot pasta med kylling og svampe',foto:'fotos/retter/pasta/svampepasta.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','400 g kyllingebryst','250 g champignon','1 løg','1 spsk olie','8 dl vand','1 stk bouillonterning','1 dl madlavningsfløde','1 tsk salt'],
 trin:['Steg kylling i tern i olie i en stor gryde. Tag den op.','Steg champignon og løg i gryden.','Kom pasta, vand og bouillon i, og kog under låg i ca. 12 minutter. Rør tit.','Rør fløde og kylling i, og varm igennem.','Smag til med salt.']},
{id:'p-rejer-hvidloeg',kat:'Pasta & nudler',navn:'Pasta med rejer og hvidløg',foto:'fotos/retter/pasta/rejepasta.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g spaghetti','400 g rejer','4 fed hvidløg','3 spsk olie','1 knsp chiliflager','1 stk citron','1 bundt persille','1 tsk salt'],
 trin:['Kog spaghettien efter pakken.','Steg hvidløg og chili i olie et minut.','Kom rejerne på, og steg dem 2–3 minutter (frosne rejer skal tøes op først).','Vend spaghetti, citronsaft og hakket persille i.','Smag til med salt.']},
{id:'p-spaghetti-kodboller',kat:'Pasta & nudler',navn:'Spaghetti med kødboller',foto:'fotos/retter/pasta/kodboller.jpg',tid:40,portioner:4,tags:[],
 ing:['500 g hakket oksekød','1 æg','3 spsk rasp','1 løg','2 fed hvidløg','2 spsk olie','2 dåser hakkede tomater','1 tsk oregano','400 g spaghetti','1 tsk salt'],
 trin:['Rør kød, æg, rasp, salt og halvdelen af det hakkede løg sammen. Form små boller.','Brun kødbollerne i olie, og tag dem op.','Svits resten af løget og hvidløg, kom tomater og oregano i, og kog 5 minutter.','Kom kødbollerne i sovsen, og lad dem simre 15 minutter.','Kog spaghettien, og server med kødboller og sovs.']},
{id:'p-tagliatelle-laks',kat:'Pasta & nudler',navn:'Tagliatelle med laks og spinat',foto:'fotos/retter/v9/p-tagliatelle-laks.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g tagliatelle','400 g laks','1 spsk olie','2,5 dl madlavningsfløde','100 g frisk spinat','1 stk citron','1 tsk salt','1 knsp peber'],
 trin:['Kog pastaen efter pakken.','Skær laksen i tern, og steg den kort i olie.','Hæld fløde på, og kom spinat og revet citronskal i.','Lad det simre 2 minutter, og smag til med salt, peber og citronsaft.','Vend pastaen forsigtigt i.']},
{id:'p-bacon-aerter',kat:'Pasta & nudler',navn:'Pasta med bacon og ærter',foto:'fotos/retter/pasta/baconaerter.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','200 g bacon','300 g frosne ærter','2 dl madlavningsfløde','50 g revet parmesan','1 knsp peber'],
 trin:['Kog pastaen efter pakken. Kom ærterne i de sidste 2 minutter.','Steg bacon i tern sprød.','Hæld fløde på baconen, og lad det simre et minut.','Vend pasta og ærter i.','Drys med parmesan og peber.']},
{id:'p-cannelloni',kat:'Pasta & nudler',navn:'Cannelloni med oksekød',foto:'fotos/retter/v3/p-cannelloni.jpg',tid:70,portioner:4,tags:[],
 ing:['500 g hakket oksekød','1 løg','2 fed hvidløg','2 dåser hakkede tomater','1 tsk oregano','250 g cannellonirør','30 g smør','2 spsk hvedemel','5 dl mælk','100 g revet ost','1 tsk salt'],
 trin:['Brun kødet med hakket løg og hvidløg. Kom 1 dåse tomater og oregano i, og kog 10 minutter. Smag til.','Fyld cannellonirørene med kødet, og læg dem i et fad.','Hæld den anden dåse tomater over.','Lav hvid sovs af smør, mel og mælk, og hæld den over. Drys med ost.','Bag ved 200 °C i ca. 35 minutter, til rørene er møre.']},
{id:'p-graeskarsovs',kat:'Pasta & nudler',navn:'Pasta med græskarsovs',foto:'fotos/retter/pasta/graeskar.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['400 g pasta','600 g græskar','1 løg','2 fed hvidløg','2 spsk olie','3 dl vand','1 stk bouillonterning','1 dl madlavningsfløde','50 g revet parmesan','1 tsk salt'],
 trin:['Skræl græskarret, og skær det i tern.','Svits løg og hvidløg i olie, og kom græskar, vand og bouillon i. Kog ca. 15 minutter, til græskarret er mørt.','Blend det til en glat sovs med fløden. Smag til med salt.','Kog pastaen.','Vend pastaen i sovsen, og drys med parmesan.']},
{id:'p-bagt-feta',kat:'Pasta & nudler',navn:'Pasta med bagte cherrytomater og feta',foto:'fotos/retter/pasta/fetapasta.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['500 g cherrytomater','200 g feta','3 spsk olie','2 fed hvidløg','1 tsk oregano','400 g pasta','1 knsp peber'],
 trin:['Tænd ovnen på 200 °C. Kom tomaterne i et fad, og læg fetaen i midten.','Hæld olie over, og drys med hvidløg, oregano og peber.','Bag i ca. 30 minutter.','Kog imens pastaen.','Mos feta og tomater sammen i fadet, og vend pastaen i.']},
{id:'p-padthai-kylling',kat:'Pasta & nudler',navn:'Pad Thai med kylling',foto:'fotos/retter/pasta/padthai.jpg',tid:30,portioner:4,tags:[],
 ing:['250 g risnudler','400 g kyllingebryst','2 spsk olie','2 æg','2 fed hvidløg','150 g bønnespirer','4 forårsløg','3 spsk fiskesauce','2 spsk sukker','1 stk lime','50 g peanuts'],
 trin:['Læg risnudlerne i varmt vand efter pakken.','Steg kylling i strimler i olie ved høj varme. Kom hvidløg på.','Skub til side, slå æggene ud, og rør dem til de stivner.','Kom nudler, fiskesauce, sukker og limesaft på, og vend det hele.','Vend bønnespirer og forårsløg i, og drys med hakkede peanuts.']},
{id:'p-nudler-oksekoed',kat:'Pasta & nudler',navn:'Stegte nudler med oksekød',foto:'fotos/retter/pasta/oksenudler.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['250 g ægnudler','400 g oksekød i strimler','2 spsk olie','1 løg','1 stk rød peberfrugt','200 g broccoli','2 fed hvidløg','4 spsk soja','1 spsk østerssauce'],
 trin:['Kog nudlerne efter pakken, og skyl dem i koldt vand.','Steg kødet hurtigt i olie ved høj varme, og tag det op.','Steg grøntsager og hvidløg i 3–4 minutter.','Kom kød, nudler, soja og østerssauce i.','Vend det hele, til det er varmt.']},
{id:'p-ramen-kylling',kat:'Pasta & nudler',navn:'Ramen med kylling og blødkogt æg',foto:'fotos/retter/pasta/ramen.jpg',tid:30,portioner:4,tags:[],
 ing:['4 æg','1,5 l vand','2 stk bouillonterning','3 spsk soja','2 fed hvidløg','1 spsk frisk ingefær','400 g kyllingebryst','250 g ramennudler','4 forårsløg','100 g frisk spinat'],
 trin:['Kog æggene i 6½ minut, og kom dem i koldt vand. Pil dem.','Kog vand, bouillon, soja, hvidløg og ingefær op.','Kom kyllingen i, og kog 12 minutter. Tag den op, og skær den i skiver.','Kog nudlerne i suppen, og kom spinaten i til sidst.','Fordel i skåle med kylling, halverede æg og forårsløg.']},
{id:'p-udon-teriyaki',kat:'Pasta & nudler',navn:'Udon nudler med teriyaki kylling',foto:'fotos/retter/v3/p-udon-teriyaki.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['600 g udonnudler','400 g kyllingebryst','1 spsk olie','1 dl teriyakisauce','200 g broccoli','1 stk rød peberfrugt','1 spsk sesamfrø'],
 trin:['Steg kylling i strimler i olie.','Kom broccoli og peberfrugt på, og steg 3 minutter.','Kom udonnudlerne i (skyl dem først i varmt vand).','Hæld teriyakisauce over, og vend det hele.','Drys med sesamfrø.']},
{id:'p-glasnudelsalat',kat:'Pasta & nudler',navn:'Glasnudelsalat med oksekød',foto:'fotos/retter/pasta/glasnudel.jpg',tid:25,portioner:4,tags:[],
 ing:['200 g glasnudler','300 g oksekød i strimler','1 spsk olie','1 agurk','2 gulerødder','1 bundt koriander','3 spsk fiskesauce','2 stk lime','1 spsk sukker','1 knsp chiliflager'],
 trin:['Læg glasnudlerne i kogende vand i 3–4 minutter, og skyl dem kolde.','Steg kødet hurtigt i olie.','Skær agurk og gulerødder i tynde strimler.','Rør fiskesauce, limesaft, sukker og chili sammen.','Vend nudler, kød, grønt, koriander og dressing sammen.']},
{id:'p-peanut-nudler',kat:'Pasta & nudler',navn:'Peanutbutter-nudler med kylling',foto:'fotos/retter/pasta/peanut.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['250 g nudler','400 g kyllingebryst','1 spsk olie','4 spsk peanutbutter','3 spsk soja','1 spsk sød chilisauce','1 dl varmt vand','4 forårsløg','1 agurk'],
 trin:['Kog nudlerne efter pakken.','Steg kylling i strimler i olie.','Rør peanutbutter, soja, chilisauce og varmt vand til en sovs.','Vend nudler, kylling og sovs sammen.','Top med forårsløg og agurk.']},
{id:'p-nudelsuppe-ingefaer',kat:'Pasta & nudler',navn:'Nudelsuppe med kylling og ingefær',foto:'fotos/retter/pasta/nudelsuppe.jpg',tid:30,portioner:4,tags:[],
 ing:['1,5 l vand','2 stk bouillonterning','1 spsk frisk ingefær','2 fed hvidløg','400 g kyllingebryst','2 gulerødder','150 g nudler','2 spsk soja','4 forårsløg'],
 trin:['Kog vand, bouillon, revet ingefær og hvidløg op.','Kom kylling og gulerødder i skiver i, og kog 12 minutter.','Tag kyllingen op, og riv den i stykker.','Kog nudlerne i suppen i 4 minutter, og kom kyllingen i igen.','Smag til med soja, og drys med forårsløg.']},
{id:'p-citron-parmesan',kat:'Pasta & nudler',navn:'Pasta med citron og parmesan',foto:'fotos/retter/pasta/citronpasta.jpg',tid:15,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g spaghetti','40 g smør','1 stk citron','75 g revet parmesan','1 knsp peber','1 tsk salt'],
 trin:['Kog spaghettien efter pakken. Gem 1 dl kogevand.','Smelt smørret, og kom revet citronskal og saft i.','Vend spaghettien i med parmesan og lidt kogevand, til det er cremet.','Smag til med salt og rigeligt peber.']},
{id:'p-broccolisovs',kat:'Pasta & nudler',navn:'Pasta med broccolisovs',foto:'fotos/retter/pasta/broccolipasta.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','500 g broccoli','2 fed hvidløg','3 spsk olie','50 g revet parmesan','1 stk citron','1 tsk salt'],
 trin:['Kog broccolien i saltet vand i 5 minutter. Tag den op, og kog pastaen i samme vand.','Blend broccoli, hvidløg, olie, parmesan og lidt kogevand til en sovs.','Smag til med citron og salt.','Vend pastaen i sovsen.']},
{id:'p-gnocchi-tomat',kat:'Pasta & nudler',navn:'Gnocchi med tomatsovs og mozzarella',foto:'fotos/retter/pasta/gnocchitomat.jpg',tid:25,portioner:4,tags:['vegetar'],
 ing:['800 g gnocchi','1 løg','2 fed hvidløg','1 spsk olie','2 dåser hakkede tomater','1 tsk oregano','1 stk mozzarella','1 tsk salt'],
 trin:['Lav tomatsovs: Svits løg og hvidløg i olie, kom tomater og oregano i, og kog 10 minutter.','Kog gnocchierne efter pakken.','Vend gnocchi i sovsen, og hæld det i et fad.','Læg skiver af mozzarella på.','Gratinér ved 220 °C i ca. 10 minutter.']},
{id:'p-gnocchi-salvie',kat:'Pasta & nudler',navn:'Stegte gnocchi med salvie og smør',foto:'fotos/retter/pasta/gnocchisalvie.jpg',tid:15,portioner:4,tags:['vegetar','hurtig'],
 ing:['800 g gnocchi','60 g smør','1 bundt salvie','50 g revet parmesan','1 knsp peber'],
 trin:['Kog gnocchierne kort efter pakken, og lad dem dryppe af.','Smelt smørret på en pande, til det er gyldent.','Kom salvieblade og gnocchi på, og steg dem gyldne.','Drys med parmesan og peber.']},
{id:'p-aglio-olio',kat:'Pasta & nudler',navn:'Spaghetti aglio e olio',foto:'fotos/retter/pasta/aglio.jpg',tid:15,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g spaghetti','6 fed hvidløg','1 dl olie','1 tsk chiliflager','1 bundt persille','1 tsk salt'],
 trin:['Kog spaghettien i godt saltet vand. Gem 1 dl kogevand.','Varm olien, og steg hvidløg i tynde skiver langsomt, til de er lysegyldne.','Kom chili i.','Vend spaghetti, lidt kogevand og hakket persille i.']},
{id:'p-puttanesca',kat:'Pasta & nudler',navn:'Pasta puttanesca',foto:'fotos/retter/v3/p-puttanesca.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g spaghetti','2 spsk olie','3 fed hvidløg','4 stk ansjoser','2 dåser hakkede tomater','100 g sorte oliven','2 spsk kapers','1 knsp chiliflager'],
 trin:['Kog spaghettien efter pakken.','Svits hvidløg og ansjoser i olie, til ansjoserne smelter.','Kom tomater, oliven, kapers og chili i, og kog 10 minutter.','Vend spaghettien i sovsen.']},
{id:'p-tunpastafad',kat:'Pasta & nudler',navn:'Tun-pasta-fad med ost',foto:'fotos/retter/pasta/tunfad.jpg',tid:40,portioner:4,tags:[],
 ing:['400 g pasta','2 dåser tun i vand','1 dåse majs','30 g smør','3 spsk hvedemel','6 dl mælk','150 g revet ost','1 tsk salt'],
 trin:['Kog pastaen lidt kortere end pakken siger.','Lav hvid sovs af smør, mel og mælk. Rør halvdelen af osten i.','Vend pasta, tun og majs i sovsen, og kom det i et fad.','Drys resten af osten over.','Bag ved 200 °C i ca. 20 minutter.']},
{id:'p-kylling-broccoli-fad',kat:'Pasta & nudler',navn:'Kylling-pasta-fad med broccoli',foto:'fotos/retter/pasta/kyllingfad.jpg',tid:40,portioner:4,tags:[],
 ing:['400 g pasta','400 g kyllingebryst','1 spsk olie','400 g broccoli','2,5 dl madlavningsfløde','1 dl mælk','150 g revet ost','1 tsk salt'],
 trin:['Kog pastaen lidt kortere end pakken. Kom broccolien i de sidste 3 minutter.','Steg kylling i tern i olie.','Bland pasta, broccoli, kylling, fløde, mælk og halvdelen af osten i et fad. Smag til med salt.','Drys resten af osten over.','Bag ved 200 °C i ca. 20 minutter.']},
{id:'p-skinkepasta-fad',kat:'Pasta & nudler',navn:'Skinkepasta i fad',foto:'fotos/retter/pasta/skinkefad.jpg',tid:40,portioner:4,tags:[],
 ing:['400 g pasta','200 g skinke','200 g frosne ærter','30 g smør','3 spsk hvedemel','6 dl mælk','150 g revet ost','1 tsk salt'],
 trin:['Kog pastaen lidt kortere end pakken.','Lav hvid sovs af smør, mel og mælk. Smag til med salt.','Vend pasta, skinke i tern og ærter i sovsen, og kom det i et fad.','Drys osten over.','Bag ved 200 °C i ca. 20 minutter.']},
{id:'p-squash-citron',kat:'Pasta & nudler',navn:'Pasta med squash og citron',foto:'fotos/retter/pasta/squash.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','2 squash','2 fed hvidløg','3 spsk olie','1 stk citron','50 g revet parmesan','1 tsk salt'],
 trin:['Kog pastaen efter pakken.','Riv squashen groft, og steg den med hvidløg i olie i 5 minutter.','Kom revet citronskal og saft i.','Vend pasta og parmesan i, og smag til med salt.']}
]);

// ---------- Bid 2: Pasta & nudler (fra ejerens liste nr. 46–90) ----------
STD_OPSKRIFTER.push(...[
{id:'p-boennepasta',kat:'Pasta & nudler',navn:'Bønnepasta med kødsovs',foto:'fotos/retter/pasta/boennepasta.jpg',tid:30,portioner:4,tags:[],
 ing:['300 g hakket oksekød','1 dåse kidneybønner','1 løg','2 gulerødder','2 dåser hakkede tomater','1 spsk tomatpuré','400 g pasta','1 tsk oregano','1 tsk salt'],
 trin:['Brun kødet med hakket løg og revne gulerødder.','Kom tomater, tomatpuré, oregano og skyllede bønner i.','Lad sovsen simre 15 minutter. Bønnerne gør, at kødet rækker længere.','Kog pastaen, og smag sovsen til med salt.','Server pasta med sovs.']},
{id:'p-linsepasta-pesto',kat:'Pasta & nudler',navn:'Linsepasta med pesto',foto:'fotos/retter/pasta/linsepesto.jpg',tid:15,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g linsepasta','1 glas grøn pesto','200 g cherrytomater','100 g frisk spinat','50 g revet parmesan'],
 trin:['Kog linsepastaen efter pakken – den bliver hurtigt for blød, så smag på den.','Hæld vandet fra, og vend spinaten i, så den falder sammen.','Rør pesto og halverede tomater i.','Drys med parmesan.']},
{id:'p-avocadocreme',kat:'Pasta & nudler',navn:'Pasta med avocadocreme',foto:'fotos/retter/v3/p-avocadocreme.jpg',tid:15,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','2 stk avocado','1 fed hvidløg','1 stk citron','2 spsk olie','1 bundt basilikum','1 tsk salt'],
 trin:['Kog pastaen efter pakken. Gem lidt kogevand.','Blend avocado, hvidløg, citronsaft, olie og basilikum til en glat creme.','Vend pastaen i cremen med lidt kogevand.','Smag til med salt, og spis med det samme.']},
{id:'p-pastasalat-karry',kat:'Pasta & nudler',navn:'Kold pastasalat med kylling og karry',foto:'fotos/retter/v3/p-pastasalat-karry.jpg',tid:25,portioner:4,tags:[],
 ing:['300 g pasta','400 g kyllingebryst','1 spsk olie','2 dl creme fraiche','2 spsk mayonnaise','2 tsk karry','1 dåse ananas','1 stk rød peberfrugt','1 tsk salt'],
 trin:['Kog pastaen, og skyl den kold.','Steg kyllingen i tern i olie, og lad den køle af.','Rør creme fraiche, mayonnaise og karry til en dressing.','Vend pasta, kylling, ananastern og peberfrugt i dressingen.','Smag til med salt. God som madpakke.']},
{id:'p-pastasalat-tun',kat:'Pasta & nudler',navn:'Kold pastasalat med tun',foto:'fotos/retter/pasta/tunpastasalat.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g pasta','2 dåser tun i vand','1 dåse majs','1 agurk','1 stk rødløg','2 dl creme fraiche','1 stk citron','1 tsk salt'],
 trin:['Kog pastaen, og skyl den kold.','Hæld vandet fra tun og majs.','Skær agurk og rødløg i små tern.','Rør creme fraiche med citronsaft og salt.','Vend det hele sammen.']},
{id:'p-pastasalat-feta',kat:'Pasta & nudler',navn:'Kold pastasalat med feta og oliven',foto:'fotos/retter/pasta/fetapastasalat.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['300 g pasta','200 g feta','100 g sorte oliven','250 g cherrytomater','1 agurk','1 stk rødløg','3 spsk olie','1 spsk eddike','1 tsk oregano'],
 trin:['Kog pastaen, og skyl den kold.','Skær tomater, agurk og rødløg i stykker.','Rør olie, eddike og oregano til en dressing.','Vend pasta, grønt, oliven og smuldret feta i dressingen.']},
{id:'p-pastasalat-mozzarella',kat:'Pasta & nudler',navn:'Kold pastasalat med pesto og mozzarella',foto:'fotos/retter/pasta/mozzpastasalat.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['300 g pasta','4 spsk grøn pesto','2 stk mozzarella','250 g cherrytomater','50 g rucola'],
 trin:['Kog pastaen, og skyl den kold.','Vend pastaen i pesto.','Riv mozzarellaen i stykker, og halvér tomaterne.','Vend tomater, mozzarella og rucola i lige før servering.']},
{id:'p-spaghetti-muslinger',kat:'Pasta & nudler',navn:'Spaghetti med muslinger',foto:'fotos/retter/pasta/muslinger.jpg',tid:30,portioner:4,tags:[],
 ing:['1 kg blåmuslinger','400 g spaghetti','4 fed hvidløg','3 spsk olie','1 knsp chiliflager','1 dl vand','1 bundt persille'],
 trin:['Skyl muslingerne, og smid dem ud, der er knuste eller ikke lukker, når man banker på dem.','Kog spaghettien efter pakken.','Svits hvidløg og chili i olie i en stor gryde. Kom muslinger og vand i, læg låg på, og damp i 4–5 minutter.','Smid muslinger ud, der ikke har åbnet sig.','Vend spaghetti og hakket persille i.']},
{id:'p-pasta-blaeksprutte',kat:'Pasta & nudler',navn:'Pasta med blæksprutte',foto:'fotos/retter/v3/p-pasta-blaeksprutte.jpg',tid:30,portioner:4,tags:[],
 ing:['400 g blæksprutteringe','400 g spaghetti','3 fed hvidløg','2 spsk olie','1 dåse hakkede tomater','1 knsp chiliflager','1 bundt persille','1 tsk salt'],
 trin:['Kog spaghettien efter pakken.','Svits hvidløg og chili i olie.','Kom tomaterne i, og kog 10 minutter.','Kom blæksprutteringene i, og kog kun 2–3 minutter – ellers bliver de seje.','Vend pasta og persille i, og smag til med salt.']},
{id:'p-lasagnette-okse',kat:'Pasta & nudler',navn:'Lasagnette med oksekød',foto:'fotos/retter/pasta/lasagnette.jpg',tid:45,portioner:4,tags:[],
 ing:['400 g lasagnette (bølgede båndnudler)','500 g hakket oksekød','1 løg','2 fed hvidløg','2 dåser hakkede tomater','2 spsk tomatpuré','1 tsk oregano','100 g revet ost','1 tsk salt'],
 trin:['Brun kødet med hakket løg og hvidløg.','Kom tomater, tomatpuré og oregano i, og lad det simre 15 minutter.','Kog lasagnetten efter pakken.','Vend pasta og kødsovs sammen i et fad, og drys osten over.','Gratinér ved 220 °C i 10 minutter.']},
{id:'p-lasagnette-kylling',kat:'Pasta & nudler',navn:'Lasagnette med kylling og spinat',foto:'fotos/retter/v3/p-lasagnette-kylling.jpg',tid:40,portioner:4,tags:[],
 ing:['400 g lasagnette (bølgede båndnudler)','400 g kyllingebryst','1 spsk olie','2 fed hvidløg','150 g frisk spinat','2,5 dl madlavningsfløde','100 g revet ost','1 tsk salt'],
 trin:['Kog pastaen efter pakken.','Steg kylling i tern med hvidløg i olie.','Kom spinat og fløde i, og lad det simre et par minutter. Smag til med salt.','Vend pastaen i, kom det i et fad, og drys osten over.','Gratinér ved 220 °C i 10 minutter.']},
{id:'p-tortellinisuppe',kat:'Pasta & nudler',navn:'Tortellini-suppe med tomater',foto:'fotos/retter/pasta/tortellinisuppe.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['1 løg','2 fed hvidløg','1 spsk olie','2 dåser hakkede tomater','1 l vand','2 stk bouillonterning','500 g tortellini','100 g frisk spinat','25 g revet parmesan'],
 trin:['Svits løg og hvidløg i olie.','Kom tomater, vand og bouillon i, og kog 10 minutter.','Kom tortellinien i, og kog efter pakken.','Rør spinaten i til sidst.','Server med parmesan.']},
{id:'p-blomkaal-bacon',kat:'Pasta & nudler',navn:'Pasta med blomkål og bacon',foto:'fotos/retter/v3/p-blomkaal-bacon.jpg',tid:25,portioner:4,tags:[],
 ing:['400 g pasta','1 stk blomkål','200 g bacon','2 fed hvidløg','50 g revet parmesan','1 knsp peber'],
 trin:['Del blomkålen i små buketter, og kog dem med pastaen de sidste 5 minutter.','Steg bacon i tern sprød, og kom hvidløg på til sidst.','Hæld vandet fra pasta og blomkål, men gem lidt kogevand.','Vend det hele sammen med parmesan og lidt kogevand.','Drys med peber.']},
{id:'p-groenkaal-valnoed',kat:'Pasta & nudler',navn:'Pasta med grønkål og valnødder',foto:'fotos/retter/v3/p-groenkaal-valnoed.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','200 g grønkål','50 g valnødder','2 fed hvidløg','3 spsk olie','1 stk citron','50 g revet parmesan','1 tsk salt'],
 trin:['Kog pastaen efter pakken.','Rist valnødderne på en tør pande, og hak dem.','Steg hvidløg og snittet grønkål i olie, til kålen er mør.','Vend pasta, citronsaft, parmesan og nødder i.','Smag til med salt.']},
{id:'p-spaetzle',kat:'Pasta & nudler',navn:'Spätzle med ost og ristede løg',foto:'fotos/retter/v3/p-spaetzle.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['400 g hvedemel','4 æg','2 dl mælk','1 tsk salt','2 løg','30 g smør','150 g revet ost'],
 trin:['Rør mel, æg, mælk og salt til en sej dej.','Pres dejen gennem et dørslag ned i kogende saltet vand. Tag spätzlen op, når de flyder op.','Skær løgene i ringe, og steg dem gyldne i smør.','Læg spätzle og ost lagvis i et fad.','Bag ved 200 °C i 10 minutter, og top med de ristede løg.']},
{id:'p-chowmein-kylling',kat:'Pasta & nudler',navn:'Chow mein med kylling',foto:'fotos/retter/pasta/chowmein.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['250 g ægnudler','400 g kyllingebryst','2 spsk olie','1 løg','2 gulerødder','200 g spidskål','150 g bønnespirer','4 spsk soja','1 spsk østerssauce'],
 trin:['Kog nudlerne efter pakken, og skyl dem kolde.','Steg kylling i strimler ved høj varme, og tag den op.','Steg løg, gulerødder og spidskål i strimler i 3 minutter.','Kom nudler, kylling, soja og østerssauce i, og steg til nudlerne er lidt sprøde.','Vend bønnespirerne i til sidst.']},
{id:'p-chowmein-groent',kat:'Pasta & nudler',navn:'Chow mein med grøntsager',foto:'fotos/retter/pasta/chowmeingroent.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['250 g ægnudler','2 spsk olie','1 løg','2 gulerødder','1 stk rød peberfrugt','200 g spidskål','150 g bønnespirer','4 spsk soja','1 tsk sesamolie'],
 trin:['Kog nudlerne, og skyl dem kolde.','Steg alle grøntsager undtagen bønnespirer ved høj varme i 3–4 minutter.','Kom nudler og soja i, og steg videre et par minutter.','Vend bønnespirer og sesamolie i.']},
{id:'p-lomein-okse',kat:'Pasta & nudler',navn:'Lo mein med oksekød',foto:'fotos/retter/v3/p-lomein-okse.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['250 g ægnudler','400 g oksekød i strimler','2 spsk olie','2 fed hvidløg','200 g broccoli','2 gulerødder','4 spsk soja','1 spsk østerssauce','1 tsk sukker'],
 trin:['Kog nudlerne, og skyl dem.','Steg kødet hurtigt ved høj varme, og tag det op.','Steg hvidløg, broccoli og gulerødder i 3 minutter.','Rør soja, østerssauce og sukker sammen.','Vend nudler, kød og sovs i, til det hele er varmt og blankt.']},
{id:'p-singapore',kat:'Pasta & nudler',navn:'Singapore nudler',foto:'fotos/retter/v3/p-singapore.jpg',tid:25,portioner:4,tags:[],
 ing:['250 g risnudler (vermicelli)','200 g rejer','200 g kyllingebryst','2 spsk olie','2 tsk karry','1 stk rød peberfrugt','1 løg','2 æg','3 spsk soja'],
 trin:['Læg risnudlerne i varmt vand efter pakken.','Steg kylling i strimler og rejerne, og tag dem op.','Steg løg og peberfrugt med karry i 2 minutter.','Skub til side, og rør æggene, til de stivner.','Vend nudler, kylling, rejer og soja i.']},
{id:'p-yakisoba',kat:'Pasta & nudler',navn:'Yakisoba med svinekød',foto:'fotos/retter/pasta/yakisoba.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['250 g nudler','300 g svinekød i strimler','1 spsk olie','200 g spidskål','2 gulerødder','1 løg','4 spsk worcestershiresauce','2 spsk ketchup','2 spsk soja'],
 trin:['Kog nudlerne, og skyl dem.','Steg svinekødet i olie.','Kom løg, gulerødder og kål på, og steg 3 minutter.','Rør worcestershiresauce, ketchup og soja sammen.','Vend nudler og sovs i, og steg til det er varmt.']},
{id:'p-soba-sesam',kat:'Pasta & nudler',navn:'Soba nudler med sesam og agurk',foto:'fotos/retter/pasta/soba.jpg',tid:15,portioner:2,tags:['vegetar','hurtig'],
 ing:['200 g soba nudler','1 agurk','2 forårsløg','3 spsk soja','1 spsk sesamolie','1 spsk eddike','1 tsk sukker','1 spsk sesamfrø'],
 trin:['Kog nudlerne efter pakken, og skyl dem kolde.','Rør soja, sesamolie, eddike og sukker sammen.','Skær agurk i tynde strimler, og snit forårsløg.','Vend nudler, agurk og dressing sammen.','Drys med sesamfrø. Spises kold.']},
{id:'p-pho-okse',kat:'Pasta & nudler',navn:'Pho med oksekød',foto:'fotos/retter/pasta/phoboi.jpg',tid:40,portioner:4,tags:[],
 ing:['1,5 l vand','2 stk bouillonterning','1 løg','3 skiver frisk ingefær','1 stk stjerneanis','1 stang kanel','3 spsk fiskesauce','250 g risnudler','300 g oksefilet','150 g bønnespirer','1 bundt koriander','1 stk lime'],
 trin:['Kog vand, bouillon, halveret løg, ingefær, stjerneanis og kanel i 25 minutter. Si krydderierne fra, og smag til med fiskesauce.','Læg risnudlerne i varmt vand efter pakken.','Skær kødet i meget tynde skiver.','Fordel nudler og råt kød i skåle, og hæld den kogende suppe over – så bliver kødet lige netop gennem.','Top med bønnespirer, koriander og lime.']},
{id:'p-laksa-rejer',kat:'Pasta & nudler',navn:'Laksa med rejer',foto:'fotos/retter/pasta/laksa.jpg',tid:30,portioner:4,tags:[],
 ing:['3 spsk rød karrypasta','1 dåse kokosmælk','8 dl vand','1 stk bouillonterning','2 spsk fiskesauce','300 g rejer','250 g risnudler','150 g bønnespirer','1 stk lime','1 bundt koriander'],
 trin:['Steg karrypastaen i en gryde et minut.','Kom kokosmælk, vand og bouillon i, og kog 10 minutter. Smag til med fiskesauce.','Læg risnudlerne i varmt vand efter pakken.','Kom rejerne i suppen, og varm dem igennem.','Fordel nudler i skåle, hæld suppen over, og top med bønnespirer, lime og koriander.']},
{id:'p-khao-soi',kat:'Pasta & nudler',navn:'Khao Soi',foto:'fotos/retter/pasta/khaosoi.jpg',tid:35,portioner:4,tags:[],
 ing:['3 spsk gul karrypasta','1 dåse kokosmælk','6 dl vand','400 g kyllingelår uden ben','2 spsk fiskesauce','1 tsk sukker','300 g ægnudler','1 stk rødløg','1 stk lime'],
 trin:['Steg karrypastaen et minut i en gryde.','Kom kokosmælk, vand og kylling i tern i, og kog 15 minutter.','Smag til med fiskesauce og sukker.','Kog nudlerne, og steg en lille håndfuld af dem sprøde på panden til pynt.','Server nudler med suppe, rødløg, lime og de sprøde nudler på toppen.']},
{id:'p-dandan',kat:'Pasta & nudler',navn:'Dan Dan nudler',foto:'fotos/retter/pasta/dandan.jpg',tid:25,portioner:4,tags:['hurtig'],
 ing:['250 g nudler','300 g hakket svinekød','1 spsk olie','2 fed hvidløg','3 spsk soja','2 spsk peanutbutter','1 spsk chiliolie','1 spsk eddike','200 g pak choi'],
 trin:['Steg kødet sprødt med hvidløg i olie, og kom 1 spsk soja på.','Rør resten af soja, peanutbutter, chiliolie og eddike til en sovs med lidt varmt vand.','Kog nudlerne, og kom pak choi i det sidste minut.','Fordel sovs i skåle, kom nudler og pak choi i, og top med kødet.','Rør godt rundt, før du spiser.']},
{id:'p-japchae',kat:'Pasta & nudler',navn:'Japchae (koreanske glasnudler)',foto:'fotos/retter/pasta/japchae.jpg',tid:30,portioner:4,tags:[],
 ing:['200 g glasnudler af søde kartofler','200 g oksekød i strimler','1 spsk olie','1 løg','2 gulerødder','150 g champignon','100 g frisk spinat','4 spsk soja','1 spsk sesamolie','1 spsk sukker','1 spsk sesamfrø'],
 trin:['Kog glasnudlerne efter pakken, og skyl dem.','Rør soja, sesamolie og sukker sammen.','Steg kødet, og tag det op. Steg derefter løg, gulerødder og svampe.','Kom spinat, nudler, kød og sovs på panden, og vend det hele.','Drys med sesamfrø.']},
{id:'p-chorizo-floedeost',kat:'Pasta & nudler',navn:'Pasta med chorizo og flødeost',foto:'fotos/retter/pasta/chorizoflode.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','150 g chorizo','1 løg','1 dåse hakkede tomater','100 g flødeost','100 g frisk spinat','1 tsk salt'],
 trin:['Kog pastaen efter pakken.','Steg chorizo i skiver og hakket løg.','Kom tomater og flødeost i, og rør til en cremet sovs.','Rør spinaten i, og smag til med salt.','Vend pastaen i sovsen.']},
{id:'p-soltoerrede-tomater',kat:'Pasta & nudler',navn:'Pasta med kylling og soltørrede tomater',foto:'fotos/retter/pasta/soltorret.jpg',tid:25,portioner:4,tags:[],
 ing:['400 g pasta','400 g kyllingebryst','1 spsk olie','2 fed hvidløg','100 g soltørrede tomater','2,5 dl madlavningsfløde','50 g revet parmesan','100 g frisk spinat','1 tsk salt'],
 trin:['Kog pastaen.','Steg kylling i tern i olie, og drys med salt.','Kom hvidløg og snittede soltørrede tomater i.','Hæld fløde og parmesan på, og lad det simre et par minutter. Rør spinaten i.','Vend pastaen i sovsen.']},
{id:'p-artiskok-citron',kat:'Pasta & nudler',navn:'Pasta med artiskok og citron',foto:'fotos/retter/v3/p-artiskok-citron.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','1 glas artiskokhjerter','2 fed hvidløg','3 spsk olie','1 stk citron','50 g revet parmesan','1 bundt persille','1 tsk salt'],
 trin:['Kog pastaen. Gem lidt kogevand.','Skær artiskokkerne i både, og steg dem med hvidløg i olie.','Kom revet citronskal og saft i.','Vend pasta, parmesan, persille og lidt kogevand i.','Smag til med salt.']},
{id:'p-asparges-parma',kat:'Pasta & nudler',navn:'Pasta med asparges og parmaskinke',foto:'fotos/retter/v3/p-asparges-parma.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','250 g grønne asparges','100 g parmaskinke','1 spsk olie','2 dl madlavningsfløde','50 g revet parmesan','1 stk citron','1 knsp peber'],
 trin:['Kog pastaen, og kom asparges i stykker i de sidste 3 minutter.','Steg parmaskinken sprød i olie, og bræk den i stykker.','Varm fløde, parmesan og revet citronskal i en gryde.','Vend pasta og asparges i sovsen.','Top med parmaskinke og peber.']},
{id:'p-alla-norma',kat:'Pasta & nudler',navn:'Spaghetti med aubergine (Pasta alla Norma)',foto:'fotos/retter/v3/p-alla-norma.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['1 stk aubergine','4 spsk olie','2 fed hvidløg','2 dåser hakkede tomater','400 g spaghetti','1 bundt basilikum','50 g revet parmesan','1 tsk salt'],
 trin:['Skær auberginen i tern, og steg den gylden i olie. Drys med salt.','Kom hvidløg og tomater i, og lad det simre 15 minutter.','Kog spaghettien.','Vend spaghetti og basilikum i sovsen.','Server med revet ost.']},
{id:'p-linsebolognese',kat:'Pasta & nudler',navn:'Pasta med linsebolognese',foto:'fotos/retter/v3/p-linsebolognese.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['200 g røde linser','1 løg','2 gulerødder','2 fed hvidløg','2 spsk olie','2 dåser hakkede tomater','2 spsk tomatpuré','5 dl vand','1 stk bouillonterning','1 tsk oregano','400 g spaghetti','1 tsk salt'],
 trin:['Svits hakket løg, hvidløg og revne gulerødder i olie.','Kom skyllede linser, tomater, tomatpuré, vand, bouillon og oregano i.','Kog i ca. 20 minutter, til linserne er møre, og sovsen er tyk.','Kog spaghettien, og smag sovsen til med salt.','Server – billigt og mættende.']},
{id:'p-ostesovs-skinke',kat:'Pasta & nudler',navn:'Pasta med ostesovs og skinke',foto:'fotos/retter/pasta/ostesovs.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g pasta','30 g smør','2 spsk hvedemel','5 dl mælk','150 g revet ost','150 g skinke','200 g frosne ærter','1 tsk salt'],
 trin:['Kog pastaen, og kom ærterne i de sidste 2 minutter.','Smelt smørret, rør melet i, og pisk mælken i. Kog 3 minutter.','Rør osten i, til den er smeltet.','Kom skinke i tern i, og smag til med salt.','Vend pasta og ærter i sovsen.']},
{id:'p-aerte-mynte',kat:'Pasta & nudler',navn:'Pasta med ærtepuré og mynte',foto:'fotos/retter/pasta/aertemynte.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','400 g frosne ærter','1 bundt mynte','1 fed hvidløg','3 spsk olie','50 g revet parmesan','1 stk citron','1 tsk salt'],
 trin:['Kog pastaen. Kog ærterne i 3 minutter i en anden gryde.','Blend 2/3 af ærterne med mynte, hvidløg, olie, parmesan, citronsaft og lidt kogevand.','Vend pastaen i puréen.','Kom resten af ærterne i, og smag til med salt.']},
{id:'p-roedbedepesto',kat:'Pasta & nudler',navn:'Pasta med rødbedepesto',foto:'fotos/retter/pasta/roedbede.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','300 g kogte rødbeder','50 g valnødder','1 fed hvidløg','50 g revet parmesan','4 spsk olie','1 stk citron','1 tsk salt','100 g feta'],
 trin:['Kog pastaen.','Blend rødbeder, valnødder, hvidløg, parmesan, olie og citronsaft til en pesto.','Smag til med salt.','Vend pastaen i pestoen.','Smuldr feta over.']},
{id:'p-valnoeddesovs',kat:'Pasta & nudler',navn:'Pasta med valnøddesovs',foto:'fotos/retter/v3/p-valnoeddesovs.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['400 g pasta','100 g valnødder','1 fed hvidløg','1 dl mælk','50 g revet parmesan','2 spsk olie','1 bundt persille','1 tsk salt'],
 trin:['Kog pastaen.','Rist valnødderne let på en tør pande.','Blend nødder, hvidløg, mælk, parmesan og olie til en cremet sovs.','Vend pastaen i sovsen med lidt kogevand.','Drys med persille, og smag til med salt.']},
{id:'p-ansjos-rasp',kat:'Pasta & nudler',navn:'Pasta med ansjoser og rasp',foto:'fotos/retter/v3/p-ansjos-rasp.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g spaghetti','8 stk ansjoser','3 fed hvidløg','4 spsk olie','4 spsk rasp','1 knsp chiliflager','1 stk citron','1 bundt persille'],
 trin:['Kog spaghettien.','Rist rasp i 1 spsk olie, til den er gylden. Læg den til side.','Smelt ansjoser med hvidløg og chili i resten af olien.','Vend spaghetti, citronsaft og persille i.','Drys den sprøde rasp over.']},
{id:'p-ragu-svinekoed',kat:'Pasta & nudler',navn:'Tagliatelle med ragu af svinekød',foto:'fotos/retter/pasta/ragu.jpg',tid:150,portioner:4,tags:[],
 ing:['600 g svinenakke','2 spsk olie','1 løg','2 gulerødder','2 fed hvidløg','2 dåser hakkede tomater','3 dl vand','1 stk bouillonterning','1 tsk rosmarin','400 g tagliatelle','1 tsk salt'],
 trin:['Skær kødet i store stykker, og brun det godt i olie.','Kom løg, gulerødder og hvidløg i, og steg et par minutter.','Tilsæt tomater, vand, bouillon og rosmarin. Lad det simre under låg i ca. 2 timer, til kødet falder fra hinanden.','Riv kødet i stykker med to gafler, og smag til med salt.','Server med kogt tagliatelle.']},
{id:'p-orzo-kylling',kat:'Pasta & nudler',navn:'Orzo med kylling og citron',foto:'fotos/retter/v3/p-orzo-kylling.jpg',tid:30,portioner:4,tags:[],
 ing:['400 g kyllingebryst','1 spsk olie','1 løg','2 fed hvidløg','300 g orzo','8 dl vand','2 stk bouillonterning','1 stk citron','100 g frisk spinat','50 g revet parmesan'],
 trin:['Brun kylling i tern i olie, og tag den op.','Svits løg og hvidløg, og kom orzo, vand og bouillon i.','Kog under omrøring i ca. 10 minutter, til orzoen er mør.','Rør kylling, spinat, citronsaft og parmesan i.','Smag til.']},
{id:'p-orzo-feta',kat:'Pasta & nudler',navn:'Orzo med grøntsager og feta',foto:'fotos/retter/pasta/orzofeta.jpg',tid:25,portioner:4,tags:['vegetar','hurtig'],
 ing:['300 g orzo','1 squash','1 stk rød peberfrugt','250 g cherrytomater','3 spsk olie','1 stk citron','150 g feta','1 bundt basilikum','1 tsk salt'],
 trin:['Kog orzoen efter pakken.','Steg squash og peberfrugt i tern i olie, til de er møre.','Vend orzo, grøntsager, halverede tomater og citronsaft sammen.','Smuldr feta over, og drys med basilikum.','Smag til med salt – god både varm og kold.']}
]);
// Version 55: 11 retter fra Sørens madplan til 2 personer (fotos: Unsplash, se kilder.txt)
STD_OPSKRIFTER.push(...[
{id:'s55-kaalfars',kat:'Kød & fars',navn:'Kødfars med stegt hvidkål og ris',foto:'fotos/retter/v9/s55-kaalfars.jpg',tid:30,portioner:2,tags:['billig'],
 ing:['300 g hakket svinekød','400 g hvidkål','200 g gulerødder','150 g ris','1 løg','1 tsk paprika','1 spsk olie','salt','peber'],
 trin:['Kog risene efter pakken.','Brun farsen grundigt med hakket løg.','Steg snittet kål og gulerod i samme pande i 8–10 min.','Krydr med paprika, salt og peber, og servér med ris.']},
{id:'s55-hvidebonner',kat:'Grønt & vegetar',navn:'Kartofler med hvide bønner i tomat',foto:'fotos/retter/ny/hvidebonner.jpg',tid:30,portioner:2,tags:['vegetar','billig'],
 ing:['650 g kartofler','1 dåse hvide bønner','1 dåse hakkede tomater','1 løg','1 tsk oregano','1 spsk olie','salt','peber'],
 trin:['Kog kartofler i tern i ca. 12 min.','Svits løget, og tilsæt tomat, drænede bønner og oregano.','Lad det simre i 12 min., og vend kartoflerne i.','Smag til med salt og peber.']},
{id:'s55-kyllingbaade',kat:'Kød & fars',navn:'Kylling med kartoffelbåde og ærter',foto:'fotos/retter/ny/kyllingbaade.jpg',tid:45,portioner:2,tags:[],
 ing:['300 g kyllingebryst','600 g kartofler','200 g frosne ærter','1 tsk paprika','1 spsk olie','salt','peber'],
 trin:['Skær kartoflerne i både, vend dem med olie og paprika, og bag dem 35–40 min. ved 220 °C.','Skær kyllingen i stykker, og steg dem på panden, til de er helt gennemstegte.','Kog ærterne efter pakken.','Smag til med salt og peber.']},
{id:'s55-bagtekartofler',kat:'Grønt & vegetar',navn:'Bagte kartofler med bønnefyld',foto:'fotos/retter/ny/bagtekartofler.jpg',tid:70,portioner:2,tags:['vegetar','billig'],
 ing:['750 g store kartofler','1 dåse hvide bønner','1 lille dåse majs','80 g revet mozzarella','1 løg','1 tsk paprika','1 spsk olie','salt','peber'],
 trin:['Bag de store kartofler ved 210 °C i 50–65 min., til de er møre.','Svits løget med paprika, bønner og majs.','Flæk kartoflerne, fyld dem, og top med ost.','Giv dem 5 min. mere i ovnen. Smag til med salt og peber.']},
{id:'s55-kaalsuppe',kat:'Supper',navn:'Kål- og bønnesuppe med rugbrød',foto:'fotos/retter/ny/kaalsuppe.jpg',tid:35,portioner:2,tags:['billig'],
 ing:['350 g hvidkål','1 dåse kidneybønner','200 g gulerødder','400 g kartofler','1 løg','1 bouillonterning','650 ml vand','4 skiver rugbrød','1 spsk olie','salt','peber'],
 trin:['Svits løg, kål og gulerod i olie.','Tilsæt kartoffeltern, bouillon og vand, og kog i ca. 18 min.','Tilsæt de drænede bønner de sidste 5 min.','Smag til med salt og peber, og servér med rugbrød.']},
{id:'s55-karbonader',kat:'Kød & fars',navn:'Karbonader med kartofler og gulerødder',foto:'fotos/retter/ny/karbonader.jpg',tid:35,portioner:2,tags:['dansk'],
 ing:['350 g hakket svinekød','600 g kartofler','250 g gulerødder','1 æg','50 g rasp','1 spsk olie','salt','peber'],
 trin:['Kog kartofler og gulerødder møre.','Form farsen til to karbonader.','Vend dem i pisket æg og derefter i rasp.','Steg dem på begge sider, til de er gennemstegte. Smag til med salt og peber.']},
{id:'s55-rodfrugter',kat:'Grønt & vegetar',navn:'Ovnbagte rodfrugter med kikærter',foto:'fotos/retter/ny/rodfrugter.jpg',tid:45,portioner:2,tags:['vegetar','billig'],
 ing:['500 g kartofler','350 g gulerødder','2 løg','1 dåse kikærter','1 tsk paprika','1 spsk olie','salt','peber'],
 trin:['Skær kartofler, gulerødder og løg i grove tern, og vend dem med olie og paprika.','Bag ved 220 °C i ca. 35 min.','Vend de drænede kikærter med på bakken de sidste 15 min.','Smag til med salt og peber.']},
{id:'s55-rugbrodaeg',kat:'Æg & hurtigt',navn:'Rugbrød med kartofler, æg og løg',foto:'fotos/retter/ny/rugbrodaeg.jpg',tid:25,portioner:2,tags:['dansk','billig'],
 ing:['6 skiver rugbrød','450 g kartofler','4 æg','1 løg','2 spsk mayonnaise','salt','peber'],
 trin:['Kog kartoflerne møre og æggene hårdkogte (ca. 9 min.).','Skær kartofler og æg i skiver.','Smør rugbrødet med mayonnaise.','Læg kartofler, æg og fintskåret løg på. Smag til med salt og peber.']},
{id:'s55-aeggekagebroccoli',kat:'Æg & hurtigt',navn:'Ovnbagt æggekage med broccoli',foto:'fotos/retter/ny/aeggekagebroccoli.jpg',tid:40,portioner:2,tags:['vegetar'],
 ing:['5 æg','300 g broccoli','400 g kartofler','80 g revet mozzarella','1 dl mælk','1 spsk olie','salt','peber'],
 trin:['Kog kartofler i tern og broccoli, til de næsten er møre.','Læg grøntsagerne i et smurt fad.','Pisk æg og mælk sammen, hæld det over, og top med ost.','Bag ved 190 °C i ca. 25 min., til midten er fast. Smag til med salt og peber.']},
{id:'s55-kikaertspinat',kat:'Grønt & vegetar',navn:'Kikærte-spinatgryde med ris',foto:'fotos/retter/ny/kikaertspinat.jpg',tid:30,portioner:2,tags:['vegetar','billig'],
 ing:['1 dåse kikærter','200 g frossen spinat','1 dåse hakkede tomater','170 g ris','1 løg','1 tsk karry','1 spsk olie','salt','peber'],
 trin:['Kog risene efter pakken.','Svits løg og karry i olie.','Tilsæt tomat, den frosne spinat og de drænede kikærter.','Lad retten simre i 15 min., til spinaten er varm. Smag til med salt og peber.']},
{id:'s55-spinatpasta',kat:'Pasta & nudler',navn:'Pasta med spinat og ost',foto:'fotos/retter/ny/spinatpasta.jpg',tid:20,portioner:2,tags:['vegetar','hurtig','billig'],
 ing:['220 g makaroni','250 g frossen spinat','100 g revet mozzarella','2,5 dl mælk','2 spsk hvedemel','1 løg','1 spsk olie','salt','peber'],
 trin:['Kog pastaen efter pakken.','Svits løget, og varm den frosne spinat igennem.','Pisk melet ud i mælken, hæld det på, og småkog i 5 min.','Rør ost og pasta i. Smag til med salt og peber.']}
]);
// Version 56: ca. pris for 2 personer pr. ret. Kilde: Sørens prisoversigt »117 retter med priser« (vejledende discountpriser, 24-11-2026)
// og hans madplan for 2 personer (de 11 retter s55-*). Vises altid som »ca. pris«.
var CA_PRIS={"std-frikadeller":31.69,"std-biksemad":38.11,"std-braendende-kaerlighed":29.28,"std-millionboef":43.87,"std-hakkeboef":47.37,"std-stegt-flaesk":57.73,"std-burgere":61.11,"std-chili-con-carne":56.73,"std-boller-i-karry":36.62,"std-risengroed":22.31,"std-oellebroed":23.18,"std-kylling-i-karry":36.42,"std-havregroed":11.8,"std-stegt-ris":23.98,"std-dhal":37.17,"std-aeggekage":49.87,"std-pandekager":25.29,"std-shakshuka":39.79,"std-spejlaeg-rugbroed":40.3,"std-omelet":44.77,"std-porresuppe":36.42,"std-gule-aerter":46.41,"std-tomatsuppe":32.35,"std-linsesuppe":25.11,"std-kyllingesuppe":41.63,"std-chili-sin-carne":31.54,"std-groentsagstaerte":56.83,"std-tacos":74.53,"std-pizza":37.52,"std-wraps":52.76,"std-tortillapizza":41.77,"std-quesadillas":44.18,"std-falafel-pita":50.63,"std-fiskefrikadeller":45.33,"std-tunsalat-pita":47.26,"std-aeblecrumble":28.07,"std-spaghetti":45.12,"std-lasagne":63.08,"std-carbonara":40.67,"std-pasta-pesto":20.1,"std-kyllingepasta":61.12,"std-wok":51.71,"p-pesto-kylling":44.45,"p-vegetarlasagne":46.67,"p-lakselasagne":80.0,"p-mac-and-cheese":31.53,"p-alfredo-kylling":59.55,"p-arrabbiata":17.92,"p-tun-tomat":39.01,"p-tortellini-floede":58.04,"p-ravioli-ricotta":53.63,"p-onepot-chorizo":39.09,"p-onepot-kylling-svampe":57.32,"p-rejer-hvidloeg":61.3,"p-spaghetti-kodboller":53.35,"p-tagliatelle-laks":73.12,"p-bacon-aerter":25.47,"p-cannelloni":65.09,"p-graeskarsovs":36.01,"p-bagt-feta":48.82,"p-padthai-kylling":81.99,"p-nudler-oksekoed":72.53,"p-ramen-kylling":73.59,"p-udon-teriyaki":59.84,"p-glasnudelsalat":59.69,"p-peanut-nudler":34.21,"p-nudelsuppe-ingefaer":54.94,"p-citron-parmesan":37.63,"p-broccolisovs":28.24,"p-gnocchi-tomat":44.83,"p-gnocchi-salvie":49.03,"p-aglio-olio":18.57,"p-puttanesca":42.05,"p-tunpastafad":50.03,"p-kylling-broccoli-fad":49.39,"p-skinkepasta-fad":40.9,"p-squash-citron":36.79,"p-boennepasta":62.92,"p-linsepasta-pesto":45.06,"p-avocadocreme":47.06,"p-pastasalat-karry":38.41,"p-pastasalat-tun":45.55,"p-pastasalat-feta":47.05,"p-pastasalat-mozzarella":40.96,"p-spaghetti-muslinger":71.81,"p-pasta-blaeksprutte":79.76,"p-lasagnette-okse":54.36,"p-lasagnette-kylling":48.76,"p-tortellinisuppe":48.76,"p-blomkaal-bacon":44.91,"p-groenkaal-valnoed":35.88,"p-spaetzle":28.77,"p-chowmein-kylling":55.23,"p-chowmein-groent":56.73,"p-lomein-okse":53.48,"p-singapore":81.07,"p-yakisoba":42.09,"p-soba-sesam":72.03,"p-pho-okse":98.24,"p-laksa-rejer":94.01,"p-khao-soi":61.19,"p-dandan":52.56,"p-japchae":79.14,"p-chorizo-floedeost":47.09,"p-soltoerrede-tomater":38.35,"p-artiskok-citron":44.93,"p-asparges-parma":59.72,"p-alla-norma":53.86,"p-linsebolognese":20.63,"p-ostesovs-skinke":39.6,"p-aerte-mynte":32.16,"p-roedbedepesto":36.29,"p-valnoeddesovs":35.62,"p-ansjos-rasp":42.61,"p-ragu-svinekoed":53.96,"p-orzo-kylling":46.36,"p-orzo-feta":46.5,"s55-kaalfars":32.44,"s55-hvidebonner":23.22,"s55-kyllingbaade":33.41,"s55-bagtekartofler":26.71,"s55-kaalsuppe":25.26,"s55-karbonader":36.12,"s55-rodfrugter":18.92,"s55-rugbrodaeg":26.8,"s55-aeggekagebroccoli":35.6,"s55-kikaertspinat":25.22,"s55-spinatpasta":24.09,"w-aegnudler":24.98,"s-ratatouille":35.1,"f-roraeg":14.28,"f-kartoffelmos":10.38};
// Version 24: nye opskrifter + jul. Foto:'' = intet ægte foto af netop den ret endnu – tag selv et billede i appen.
STD_OPSKRIFTER.push(...[
{id:'n24-laks-ovn',kat:'Fisk',navn:'Ovnbagt laks med kartofler og broccoli',foto:'fotos/retter/v40/laks-ovn.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g laksefilet', '800 g kartofler', '1 broccoli', '1 citron', '2 spsk olie', '1 tsk dild', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Skær kartoflerne i både, vend dem i olie, salt og peber, og bag dem i 15 min.', 'Læg laks og broccoli i fadet, dryp med citron, og drys dild over.', 'Bag det hele i 15 min. mere, til laksen er lige gennemstegt.']},
{id:'n24-torsk-pande',kat:'Fisk',navn:'Stegt torsk med smørsovs og kartofler',foto:'fotos/retter/v9/d-roedspaette.jpg',tid:30,portioner:4,tags:[],
 ing:['500 g torskefilet', '800 g kartofler', '50 g smør', '2 spsk mel', '1 citron', '1 bundt persille', 'salt', 'peber'],
 trin:['Kog kartoflerne i 20 min.', 'Vend torsken i mel med salt og peber.', 'Steg fisken i halvdelen af smørret 3–4 min. på hver side.', 'Smelt resten af smørret med citronsaft og hakket persille, og hæld over fisken.']},
{id:'n24-fiskefrikadeller2',kat:'Fisk',navn:'Fiskefrikadeller med rugbrød og remoulade',foto:'fotos/retter/v3/std-fiskefrikadeller.jpg',tid:30,portioner:4,tags:['billig'],
 ing:['500 g fiskefars', '1 løg', '1 æg', '2 spsk mel', '1 dl mælk', '2 spsk smør', '8 skiver rugbrød', 'remoulade', '1 citron'],
 trin:['Rør fiskefars med revet løg, æg, mel og mælk.', 'Form frikadeller med en ske.', 'Steg dem i smør 4–5 min. på hver side.', 'Servér på rugbrød med remoulade og citron.']},
{id:'n24-fiskegratin',kat:'Fisk',navn:'Fiskegratin med spinat',foto:'fotos/retter/v40/fiskegratin.jpg',tid:40,portioner:4,tags:[],
 ing:['500 g hvid fisk', '300 g frossen spinat', '2 dl madlavningsfløde', '100 g revet ost', '1 tsk sennep', '800 g kartofler', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader, og kog kartoflerne.', 'Læg optøet spinat i et fad, og fisk i stykker ovenpå.', 'Rør fløde med sennep, salt og peber, og hæld det over.', 'Drys ost på, og bag i 20–25 min. Servér med kartofler.']},
{id:'n24-rejer-ris',kat:'Fisk',navn:'Rejer i hvidløg med ris',foto:'fotos/retter/v40/rejer-ris.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g rejer', '150 g ris', '3 fed hvidløg', '1 chili', '2 spsk olie', '1 citron', '1 bundt persille', 'salt'],
 trin:['Kog risene efter pakken.', 'Varm olien, og svits hvidløg og chili i 1 min.', 'Tilsæt rejerne, og steg dem 2–3 min.', 'Vend med citronsaft og persille, og servér med ris.']},
{id:'n24-makrel-salat',kat:'Fisk',navn:'Makrelsalat på rugbrød',foto:'fotos/retter/v4/d-makrelmad.jpg',tid:10,portioner:4,tags:['hurtig', 'billig'],
 ing:['1 dåse makrel i tomat', '2 spsk mayonnaise', '1 rødløg', '1 æble', '8 skiver rugbrød', 'purløg'],
 trin:['Mos makrellen med en gaffel.', 'Rør mayonnaise, hakket rødløg og æble i.', 'Smør det på rugbrød, og drys purløg over.']},
{id:'n24-tun-boffer',kat:'Fisk',navn:'Tunbøffer med salat',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['2 dåser tun', '2 æg', '4 spsk rasp', '1 løg', '1 tsk paprika', '2 spsk olie', '1 salathoved', '1 agurk', 'salt'],
 trin:['Dræn tunen, og rør den med æg, rasp, revet løg, paprika og salt.', 'Form 8 små bøffer.', 'Steg dem i olie 3 min. på hver side.', 'Servér med salat og agurk.']},
{id:'n24-laks-teriyaki',kat:'Fisk',navn:'Teriyaki-laks med ris og agurk',foto:'fotos/retter/v4/u-poke.jpg',tid:25,portioner:4,tags:[],
 ing:['400 g laksefilet', '150 g ris', '4 spsk sojasovs', '2 spsk honning', '1 tsk revet ingefær', '1 agurk', '1 spsk sesamfrø'],
 trin:['Kog risene.', 'Rør soja, honning og ingefær sammen.', 'Steg laksen 3 min. på hver side, hæld sovsen over, og lad den koge lidt ind.', 'Servér med ris, agurk og sesamfrø.']},
{id:'n24-fiskesuppe-tomat',kat:'Fisk',navn:'Fiskesuppe med tomat og fennikel',foto:'fotos/retter/v9/d-fiskesuppe.jpg',tid:35,portioner:4,tags:[],
 ing:['400 g hvid fisk', '1 fennikel', '1 løg', '2 fed hvidløg', '1 dåse hakkede tomater', '7 dl fiskebouillon', '2 kartofler', '1 spsk olie', 'salt', 'peber'],
 trin:['Svits løg, hvidløg og fennikel i olie.', 'Tilsæt tomat, bouillon og kartofler i tern, og kog i 15 min.', 'Kom fisken i stykker i, og lad den trække 5 min.', 'Smag til med salt og peber.']},
{id:'n24-rejecocktail',kat:'Fisk',navn:'Rejecocktail',foto:'fotos/retter/v7/k-salat-med-rejer-og-avocado.jpg',tid:15,portioner:4,tags:['hurtig'],
 ing:['300 g rejer', '1 hjertesalat', '1 avocado', '3 spsk mayonnaise', '1 spsk ketchup', '1 citron', '4 skiver franskbrød'],
 trin:['Snit salaten fint, og læg den i glas.', 'Rør mayonnaise med ketchup og lidt citronsaft.', 'Fordel rejer og avocado i glassene, og kom dressingen over.', 'Servér med ristet brød.']},
{id:'n24-sej-rodfrugter',kat:'Fisk',navn:'Sej på bagte rodfrugter',foto:'fotos/retter/v4/s-torsk.jpg',tid:45,portioner:4,tags:['billig'],
 ing:['500 g sejfilet', '4 gulerødder', '2 pastinakker', '500 g kartofler', '2 spsk olie', '1 tsk timian', '1 citron', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Skær rodfrugterne i stykker, vend dem i olie, timian, salt og peber, og bag dem i 25 min.', 'Læg fisken ovenpå, og bag 12–15 min. mere.', 'Servér med citron.']},
{id:'n24-fisk-karry',kat:'Fisk',navn:'Fisk i karry med kokosmælk',foto:'fotos/retter/v40/fisk-karry.jpg',tid:30,portioner:4,tags:[],
 ing:['500 g hvid fisk', '1 dåse kokosmælk', '2 spsk rød karrypasta', '1 peberfrugt', '1 løg', '150 g ris', '1 lime', '1 spsk olie'],
 trin:['Kog risene.', 'Svits løg og peberfrugt i olie, og rør karrypasta i.', 'Hæld kokosmælk i, og kom fisken i stykker i.', 'Lad det simre 8 min., og smag til med lime.']},
{id:'n24-kartoffelsuppe-bacon',kat:'Supper',navn:'Kartoffelsuppe med bacon',foto:'fotos/retter/v40/kartoffelsuppe-bacon.jpg',tid:35,portioner:4,tags:['billig'],
 ing:['1 kg kartofler', '1 porre', '1 løg', '1 l hønsebouillon', '1 dl madlavningsfløde', '100 g bacon', 'salt', 'peber'],
 trin:['Svits løg og porre.', 'Tilsæt kartofler i tern og bouillon, og kog i 20 min.', 'Blend suppen, og rør fløde i.', 'Steg baconen sprød, og drys den over.']},
{id:'n24-aertesuppe',kat:'Supper',navn:'Grøn ærtesuppe med mynte',foto:'fotos/retter/v40/aertesuppe.jpg',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['600 g frosne ærter', '1 løg', '8 dl grøntsagsbouillon', '1 dl creme fraiche', '1 håndfuld mynte', '1 spsk smør', 'salt', 'peber'],
 trin:['Svits løget i smør.', 'Tilsæt ærter og bouillon, og kog i 5 min.', 'Blend med mynte.', 'Smag til, og servér med en klat creme fraiche.']},
{id:'n24-broccolisuppe',kat:'Supper',navn:'Broccolisuppe med ost',foto:'fotos/retter/v40/broccolisuppe.jpg',tid:25,portioner:4,tags:['vegetar'],
 ing:['2 broccoli', '1 løg', '2 kartofler', '1 l grøntsagsbouillon', '100 g revet cheddar', 'salt', 'peber'],
 trin:['Svits løget.', 'Tilsæt broccoli, kartofler og bouillon, og kog i 15 min.', 'Blend suppen.', 'Rør osten i, og smag til.']},
{id:'n24-svampesuppe',kat:'Supper',navn:'Svampesuppe',foto:'fotos/retter/v40/svampesuppe.jpg',tid:30,portioner:4,tags:['vegetar'],
 ing:['500 g champignon', '1 løg', '2 fed hvidløg', '2 spsk smør', '2 spsk mel', '8 dl grøntsagsbouillon', '2 dl madlavningsfløde', '1 tsk timian', 'salt', 'peber'],
 trin:['Steg svampe, løg og hvidløg i smør.', 'Drys mel over, og rør bouillon i lidt ad gangen.', 'Kog i 10 min. med timian.', 'Blend halvdelen, rør fløde i, og smag til.']},
{id:'n24-hoensekoedsuppe-ris',kat:'Supper',navn:'Kyllingesuppe med ris og grøntsager',foto:'fotos/retter/v3/std-kyllingesuppe.jpg',tid:35,portioner:4,tags:['billig'],
 ing:['300 g kyllingebryst', '75 g ris', '2 gulerødder', '1 porre', '2 stænger selleri', '1,5 l hønsebouillon', 'salt', 'peber'],
 trin:['Kog bouillonen op.', 'Kom kylling, ris og grøntsager i små stykker i.', 'Kog i 20 min.', 'Tag kyllingen op, riv den i stykker, og kom den tilbage.']},
{id:'n24-graeskarsuppe',kat:'Supper',navn:'Græskarsuppe med ingefær',foto:'fotos/retter/v4/s-gulerodssuppe.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['1 kg hokkaidogræskar', '1 løg', '1 stk ingefær', '1 dåse kokosmælk', '7 dl grøntsagsbouillon', '1 spsk olie', 'salt'],
 trin:['Skær græskarret i tern – skrællen må gerne blive på.', 'Svits løg og revet ingefær i olie.', 'Tilsæt græskar og bouillon, og kog i 20 min.', 'Blend med kokosmælk, og smag til.']},
{id:'n24-minestrone-boenner',kat:'Supper',navn:'Bønnesuppe med pasta',foto:'fotos/retter/v4/s-minestrone.jpg',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 dåse kidneybønner', '1 dåse hakkede tomater', '100 g små pasta', '2 gulerødder', '1 løg', '1 l grøntsagsbouillon', '1 tsk oregano', 'parmesan'],
 trin:['Svits løg og gulerødder.', 'Tilsæt tomat, bouillon og oregano, og kog i 10 min.', 'Kom pasta og bønner i, og kog til pastaen er mør.', 'Servér med parmesan.']},
{id:'n24-tomatsuppe-fyld',kat:'Supper',navn:'Tomatsuppe med kødboller',foto:'',tid:35,portioner:4,tags:[],
 ing:['2 dåser hakkede tomater', '1 løg', '7 dl bouillon', '300 g hakket svinekød', '1 æg', '2 spsk rasp', '1 dl fløde', 'salt', 'peber'],
 trin:['Rør farsen med æg, rasp, salt og peber, og form små boller.', 'Svits løget, tilsæt tomater og bouillon, og kog 10 min.', 'Blend suppen, og tilsæt fløde.', 'Kom kødbollerne i, og kog dem i 8 min.']},
{id:'n24-hvidloegssuppe',kat:'Supper',navn:'Porre- og hvidløgssuppe',foto:'fotos/retter/porresuppe.jpg',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['3 porrer', '4 fed hvidløg', '3 kartofler', '1 l grøntsagsbouillon', '1 dl creme fraiche', '1 spsk smør', 'salt', 'peber'],
 trin:['Svits porre og hvidløg i smør.', 'Tilsæt kartofler og bouillon, og kog i 15 min.', 'Blend, og rør creme fraiche i.', 'Smag til med salt og peber.']},
{id:'n24-linsesuppe-gul',kat:'Supper',navn:'Gul linsesuppe med citron',foto:'fotos/retter/linsesuppe.jpg',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['250 g røde linser', '1 løg', '2 gulerødder', '1 tsk spidskommen', '1 tsk gurkemeje', '1,2 l grøntsagsbouillon', '1 citron', 'salt'],
 trin:['Svits løg og gulerødder med krydderierne.', 'Tilsæt linser og bouillon, og kog i 20 min.', 'Blend suppen.', 'Smag til med citronsaft og salt.']},
{id:'n24-groent-gryde',kat:'Grønt & vegetar',navn:'Grøntsagsgryde med kikærter og kartofler',foto:'fotos/retter/v4/s-chana.jpg',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 dåse kikærter', '500 g kartofler', '1 squash', '1 peberfrugt', '1 løg', '1 dåse hakkede tomater', '1 tsk paprika', '1 tsk spidskommen', '1 spsk olie', 'salt'],
 trin:['Svits løg og krydderier i olie.', 'Tilsæt kartofler i tern, tomat og 2 dl vand, og kog i 15 min.', 'Kom squash, peberfrugt og kikærter i, og kog 10 min. mere.', 'Smag til med salt.']},
{id:'n24-vegetar-chili',kat:'Grønt & vegetar',navn:'Vegetar-chili med bønner',foto:'fotos/retter/chili.jpg',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['2 dåser bønner', '1 dåse hakkede tomater', '1 løg', '1 peberfrugt', '1 dåse majs', '2 tsk chilikrydderi', '1 spsk olie', '150 g ris', 'salt'],
 trin:['Kog risene.', 'Svits løg og peberfrugt med chilikrydderi.', 'Tilsæt tomat, bønner og majs, og kog i 15 min.', 'Smag til, og servér med ris.']},
{id:'n24-ovngrontsager-feta',kat:'Grønt & vegetar',navn:'Bagte grøntsager med feta og bulgur',foto:'fotos/retter/v4/s-ratatouille.jpg',tid:40,portioner:4,tags:['vegetar'],
 ing:['1 squash', '1 aubergine', '2 peberfrugter', '1 rødløg', '200 g feta', '150 g bulgur', '2 spsk olie', '1 tsk oregano', 'salt', 'peber'],
 trin:['Tænd ovnen på 220 grader.', 'Skær grøntsagerne i stykker, vend dem i olie, oregano, salt og peber, og bag i 25 min.', 'Kog bulguren efter pakken.', 'Smuldr feta over grøntsagerne, og servér med bulgur.']},
{id:'n24-spinat-ricotta-taerte',kat:'Grønt & vegetar',navn:'Spinattærte med ost',foto:'fotos/retter/taerte.jpg',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 færdig tærtebund', '450 g frossen spinat', '3 æg', '2 dl mælk', '100 g revet ost', '1 løg', 'muskatnød', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Tø spinaten op, og pres vandet ud.', 'Pisk æg og mælk, og rør spinat, hakket løg, ost og krydderier i.', 'Hæld fyldet i tærtebunden, og bag i 35 min.']},
{id:'n24-blomkaal-ovn',kat:'Grønt & vegetar',navn:'Ovnbagt blomkål med kikærter og yoghurt',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['1 blomkål', '1 dåse kikærter', '2 spsk olie', '1 tsk spidskommen', '1 tsk paprika', '2 dl yoghurt naturel', '1 fed hvidløg', 'salt'],
 trin:['Tænd ovnen på 220 grader.', 'Del blomkålen i buketter, og vend med kikærter, olie, krydderier og salt.', 'Bag i 25 min., til det er gyldent.', 'Rør yoghurt med revet hvidløg og servér til.']},
{id:'n24-falafelbowl',kat:'Grønt & vegetar',navn:'Falafel-skål med hummus og salat',foto:'fotos/retter/falafel.jpg',tid:25,portioner:4,tags:['vegetar'],
 ing:['16 frosne falafler', '200 g hummus', '1 agurk', '4 tomater', '150 g bulgur', '1 rødløg', '2 dl yoghurt naturel'],
 trin:['Bag falaflerne efter pakken.', 'Kog bulguren.', 'Skær agurk, tomat og rødløg i tern.', 'Fordel det hele i skåle med hummus og yoghurt.']},
{id:'n24-svampestroganoff',kat:'Grønt & vegetar',navn:'Svampe-stroganoff med ris',foto:'fotos/retter/v4/so-champignon.jpg',tid:30,portioner:4,tags:['vegetar'],
 ing:['500 g champignon', '1 løg', '2 tsk paprika', '2 dl madlavningsfløde', '1 spsk tomatpuré', '150 g ris', '1 spsk olie', 'salt', 'peber'],
 trin:['Kog risene.', 'Steg svampe og løg godt brune i olie.', 'Rør paprika og tomatpuré i, og hæld fløden ved.', 'Lad det simre 5 min., smag til, og servér med ris.']},
{id:'n24-linsefrikadeller',kat:'Grønt & vegetar',navn:'Linsefrikadeller med kartofler og tzatziki',foto:'fotos/retter/v40/linsefrikadeller.jpg',tid:40,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g røde linser', '1 løg', '2 æg', '6 spsk havregryn', '1 tsk spidskommen', '2 spsk olie', '800 g kartofler', '2 dl tzatziki', 'salt'],
 trin:['Kog linserne i 10 min., og lad dem dryppe af.', 'Mos dem med revet løg, æg, havregryn, spidskommen og salt.', 'Form frikadeller, og steg dem i olie 4 min. på hver side.', 'Servér med kogte kartofler og tzatziki.']},
{id:'n24-kartoffelgratin',kat:'Grønt & vegetar',navn:'Kartoffelgratin med porre',foto:'fotos/retter/v9/d-floedekartofler.jpg',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 kg kartofler', '2 porrer', '3 dl madlavningsfløde', '1 dl mælk', '100 g revet ost', '1 fed hvidløg', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Skær kartoflerne i tynde skiver og porren i ringe.', 'Læg dem lagvis i et fad med salt og peber.', 'Varm fløde, mælk og hvidløg, hæld det over, drys ost på, og bag i 45 min.']},
{id:'n24-hakkeboeffer-loeg',kat:'Kød & fars',navn:'Hakkebøffer med kartofler og bønner',foto:'fotos/retter/v3/std-hakkeboef.jpg',tid:30,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '800 g kartofler', '300 g grønne bønner', '1 løg', '2 spsk smør', '2 dl bouillon', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Form 4 bøffer, og krydr med salt og peber.', 'Steg dem i smør 3–4 min. på hver side, og steg løget i stykker bagefter.', 'Kog bønnerne 4 min., og lav en hurtig sovs af bouillon på panden.']},
{id:'n24-kyllingelaar',kat:'Kød & fars',navn:'Ovnbagte kyllingelår med kartofler',foto:'fotos/retter/v9/d-kylling.jpg',tid:60,portioner:4,tags:['billig'],
 ing:['8 kyllingeunderlår', '1 kg kartofler', '2 spsk olie', '2 tsk paprika', '1 tsk timian', '1 agurk', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Vend lår og kartoffelbåde i olie, paprika, timian, salt og peber.', 'Bag det hele i 45–50 min.', 'Servér med agurkesalat.']},
{id:'n24-svinemoerbrad-svampe',kat:'Kød & fars',navn:'Mørbrad i flødesovs med champignon',foto:'fotos/retter/v7/k-pasta-med-oksekoed-i-strimler-i-floedeso.jpg',tid:35,portioner:4,tags:[],
 ing:['1 svinemørbrad', '250 g champignon', '1 løg', '2,5 dl madlavningsfløde', '1 spsk smør', '1 tsk paprika', '150 g ris', 'salt', 'peber'],
 trin:['Kog risene.', 'Skær mørbraden i medaljoner, og brun dem i smør.', 'Steg svampe og løg, tilsæt fløde og paprika.', 'Læg kødet i sovsen, og lad det simre 8 min.']},
{id:'n24-kyllingespyd',kat:'Kød & fars',navn:'Kyllingespyd med ris og tzatziki',foto:'fotos/retter/v7/k-grillet-kyllingebryst.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 peberfrugt', '1 rødløg', '2 spsk olie', '1 tsk oregano', '1 citron', '150 g ris', '2 dl tzatziki', 'salt'],
 trin:['Skær kylling og grøntsager i stykker, og vend dem i olie, oregano, citron og salt.', 'Sæt dem på spyd.', 'Steg spyddene på panden eller i ovnen ved 220 grader i 15 min.', 'Servér med ris og tzatziki.']},
{id:'n24-kebabfars',kat:'Kød & fars',navn:'Kødboller i tomatsovs med kartoffelmos',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g hakket svinekød', '1 æg', '3 spsk rasp', '1 løg', '1 dåse hakkede tomater', '1 kg kartofler', '2 dl mælk', '30 g smør', 'salt', 'peber'],
 trin:['Rør fars med æg, rasp, revet løg, salt og peber, og form boller.', 'Brun dem på panden, hæld tomat ved, og simr i 15 min.', 'Kog kartoflerne, og mos dem med mælk og smør.', 'Servér kødbollerne på mosen.']},
{id:'n24-paprikagryde',kat:'Kød & fars',navn:'Paprikagryde med svinekød og ris',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g svinekød i tern', '1 løg', '2 peberfrugter', '2 spsk paprika', '1 dåse hakkede tomater', '1 dl creme fraiche', '150 g ris', '1 spsk olie', 'salt'],
 trin:['Brun kødet i olie.', 'Tilsæt løg, peberfrugt og paprika.', 'Hæld tomat ved, og simr under låg i 30 min.', 'Rør creme fraiche i, og servér med ris.']},
{id:'n24-pitabroed-kylling',kat:'Unges favoritter',navn:'Pita med kylling og hvidløgsdressing',foto:'fotos/retter/v4/u-kebab.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['4 pitabrød', '400 g kyllingebryst', '1 tsk kebabkrydderi', '1 hjertesalat', '2 tomater', '2 dl yoghurt naturel', '1 fed hvidløg', '1 spsk olie'],
 trin:['Skær kyllingen i strimler, og steg den med krydderi i olie.', 'Rør yoghurt med revet hvidløg.', 'Varm pitabrødene.', 'Fyld dem med salat, tomat, kylling og dressing.']},
{id:'n24-ovnpoelser',kat:'Unges favoritter',navn:'Pølser i ovn med kartoffelbåde',foto:'fotos/retter/v40/ovnpoelser.jpg',tid:40,portioner:4,tags:['billig'],
 ing:['8 pølser', '1 kg kartofler', '2 spsk olie', '1 tsk paprika', 'ketchup', 'sennep', 'salt'],
 trin:['Tænd ovnen på 220 grader.', 'Vend kartoffelbåde i olie, paprika og salt, og bag i 20 min.', 'Læg pølserne i fadet, og bag 15 min. mere.', 'Servér med ketchup og sennep.']},
{id:'n24-kyllingeburger',kat:'Unges favoritter',navn:'Kyllingeburger med coleslaw',foto:'fotos/retter/v40/kyllingeburger.jpg',tid:30,portioner:4,tags:[],
 ing:['4 burgerboller', '400 g kyllingebryst', '1 æg', '1 dl rasp', '300 g hvidkål', '1 gulerod', '3 spsk mayonnaise', '1 spsk olie', 'salt'],
 trin:['Skær kyllingen i 4 flade stykker, vend dem i æg og så rasp med salt.', 'Steg dem 4 min. på hver side.', 'Riv kål og gulerod, og rør med mayonnaise.', 'Byg burgerne med kylling og coleslaw.']},
{id:'n24-pizza-pande',kat:'Unges favoritter',navn:'Pandepizza',foto:'fotos/retter/pizza.jpg',tid:30,portioner:4,tags:[],
 ing:['250 g hvedemel', '1,5 dl vand', '1 tsk bagepulver', '2 spsk olie', '1 dl tomatsovs', '150 g revet mozzarella', '100 g skinke', '1 tsk oregano', 'salt'],
 trin:['Rør mel, bagepulver, salt, vand og olie til en dej.', 'Tryk dejen ud i en pande med lidt olie, og steg den 4 min.', 'Vend den, og kom tomatsovs, skinke, ost og oregano på.', 'Læg låg på, og steg 6–8 min., til osten er smeltet.']},
{id:'n24-toast-hawaii',kat:'Unges favoritter',navn:'Toast Hawaii',foto:'fotos/retter/v4/u-pariser.jpg',tid:15,portioner:4,tags:['hurtig'],
 ing:['8 skiver toastbrød', '8 skiver skinke', '4 skiver ananas', '8 skiver ost', 'smør'],
 trin:['Tænd ovnen på 220 grader.', 'Smør brødet, og læg skinke, ananas og ost på.', 'Bag i 8–10 min., til osten bobler.']},
{id:'n24-tacos-fisk',kat:'Mexicansk & street food',navn:'Fisketacos med kålsalat',foto:'fotos/retter/tacos.jpg',tid:25,portioner:4,tags:[],
 ing:['8 små tortillas', '400 g hvid fisk', '1 tsk chilikrydderi', '2 spsk mel', '200 g hvidkål', '1 lime', '1 dl creme fraiche', '1 avocado', '1 spsk olie', 'salt'],
 trin:['Vend fisken i mel, chili og salt.', 'Steg den i olie 3 min. på hver side.', 'Snit kålen fint, og vend den med limesaft og salt.', 'Fyld tortillas med fisk, kål, avocado og creme fraiche.']},
{id:'n24-burrito',kat:'Mexicansk & street food',navn:'Burritos med oksekød og ris',foto:'fotos/retter/v4/u-burrito.jpg',tid:30,portioner:4,tags:[],
 ing:['4 store tortillas', '400 g hakket oksekød', '100 g ris', '1 dåse sorte bønner', '1 pose tacokrydderi', '100 g revet ost', '1 dl salsa'],
 trin:['Kog risene.', 'Brun kødet, og rør tacokrydderi og drænede bønner i.', 'Fordel ris, kød, ost og salsa på tortillas.', 'Fold dem sammen, og rist dem kort på panden.']},
{id:'n24-enchilada-kylling',kat:'Mexicansk & street food',navn:'Enchiladas med kylling',foto:'fotos/retter/v7/k-enchiladas-pulled-pork.jpg',tid:45,portioner:4,tags:[],
 ing:['8 tortillas', '400 g kyllingebryst', '1 dåse sorte bønner', '4 dl tomatsovs', '1 tsk spidskommen', '150 g revet ost', '1 løg', '1 spsk olie'],
 trin:['Tænd ovnen på 200 grader.', 'Steg kylling i strimler med løg og spidskommen, og vend bønnerne i.', 'Rul fyldet ind i tortillas, og læg dem i et fad.', 'Hæld tomatsovs over, drys ost på, og bag i 20 min.']},
{id:'n24-nachos-ovn',kat:'Mexicansk & street food',navn:'Nachos med bønner og ost i ovn',foto:'fotos/retter/v4/u-nachos.jpg',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['200 g tortillachips', '1 dåse kidneybønner', '150 g revet cheddar', '1 dl salsa', '1 avocado', '1 dl creme fraiche', '1 rødløg'],
 trin:['Tænd ovnen på 200 grader.', 'Fordel chips i et fad med bønner og ost.', 'Bag i 8 min.', 'Kom salsa, avocado i tern, rødløg og creme fraiche på.']},
{id:'n24-quesadilla-kylling',kat:'Mexicansk & street food',navn:'Quesadillas med kylling og majs',foto:'fotos/retter/quesadilla.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['8 tortillas', '300 g kyllingebryst', '1 dåse majs', '150 g revet ost', '1 tsk paprika', '1 spsk olie', '1 dl salsa'],
 trin:['Steg kyllingen i små stykker med paprika.', 'Fordel kylling, majs og ost på 4 tortillas, og læg en tortilla over hver.', 'Steg dem 2–3 min. på hver side.', 'Skær dem i trekanter, og servér med salsa.']},
{id:'n24-aeggemuffins',kat:'Æg & hurtigt',navn:'Æggemuffins med skinke og grønt',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['6 æg', '1 dl mælk', '100 g skinke', '1 peberfrugt', '50 g revet ost', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader, og smør en muffinform.', 'Pisk æg og mælk med salt og peber.', 'Fordel skinke, peberfrugt og ost i formen, og hæld æggemassen over.', 'Bag i 15 min.']},
{id:'n24-aeg-curry',kat:'Æg & hurtigt',navn:'Æg i karry med ris',foto:'fotos/retter/v40/aeg-curry.jpg',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['6 æg', '150 g ris', '1 løg', '2 tsk karry', '2 spsk smør', '2 spsk mel', '4 dl mælk', 'salt'],
 trin:['Kog risene, og kog æggene i 8 min.', 'Svits løget med karry i smør, og drys mel over.', 'Rør mælken i lidt ad gangen, og kog sovsen 3 min.', 'Kom de halverede æg i sovsen, og servér med ris.']},
{id:'n24-french-toast',kat:'Æg & hurtigt',navn:'Arme riddere',foto:'fotos/retter/v40/french-toast.jpg',tid:15,portioner:4,tags:['hurtig', 'billig'],
 ing:['8 skiver franskbrød', '3 æg', '2 dl mælk', '1 tsk kanel', '1 spsk sukker', '2 spsk smør'],
 trin:['Pisk æg, mælk, kanel og sukker sammen.', 'Dyp brødskiverne i blandingen.', 'Steg dem i smør 2 min. på hver side.', 'Servér med bær eller syltetøj.']},
{id:'n24-omelet-groent',kat:'Æg & hurtigt',navn:'Omelet med kartofler og spinat',foto:'fotos/retter/v7/k-spansk-kartoffeltortilla.jpg',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['6 æg', '3 kolde kogte kartofler', '100 g spinat', '1 løg', '50 g revet ost', '1 spsk olie', 'salt', 'peber'],
 trin:['Steg løg og kartofler i skiver i olie.', 'Kom spinaten i, og lad den falde sammen.', 'Pisk æggene med salt og peber, og hæld dem over.', 'Drys ost på, læg låg på, og steg ved lav varme i 8 min.']},
{id:'n24-aeg-tomat',kat:'Æg & hurtigt',navn:'Kinesiske æg med tomat og ris',foto:'',tid:15,portioner:4,tags:['hurtig', 'billig'],
 ing:['5 æg', '4 tomater', '2 forårsløg', '1 spsk sojasovs', '1 tsk sukker', '150 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Rør æggene i olie, og tag dem af panden.', 'Steg tomatbåde 3 min. med soja og sukker.', 'Vend æggene i, drys forårsløg over, og servér med ris.']},
{id:'n24-risotto-aerter',kat:'Ris, korn & grød',navn:'Risotto med ærter og citron',foto:'fotos/retter/v7/k-risotto-klassisk.jpg',tid:35,portioner:4,tags:['vegetar'],
 ing:['250 g risottoris', '1 løg', '1 l grøntsagsbouillon', '200 g frosne ærter', '1 citron', '50 g parmesan', '1 spsk smør'],
 trin:['Svits løg og ris i smør.', 'Tilsæt varm bouillon lidt ad gangen under omrøring i ca. 20 min.', 'Rør ærter i de sidste 3 min.', 'Smag til med citron og parmesan.']},
{id:'n24-byggrod',kat:'Ris, korn & grød',navn:'Byggrød med æble og kanel',foto:'fotos/retter/havregrod.jpg',tid:25,portioner:4,tags:['billig'],
 ing:['2 dl byggryn', '6 dl vand', '2 dl mælk', '1 æble', '1 tsk kanel', '1 spsk sukker', '1 knivspids salt'],
 trin:['Kog byggryn i vand med salt i 15 min.', 'Rør mælk i, og kog 5 min. mere.', 'Riv æblet i.', 'Drys kanel og sukker over.']},
{id:'n24-bulgursalat',kat:'Ris, korn & grød',navn:'Bulgursalat med kylling og grønt',foto:'fotos/retter/v4/s-tabbouleh.jpg',tid:25,portioner:4,tags:[],
 ing:['200 g bulgur', '300 g kyllingebryst', '1 agurk', '200 g cherrytomater', '1 bundt persille', '1 citron', '2 spsk olie', 'salt'],
 trin:['Kog bulguren, og lad den køle lidt af.', 'Steg kyllingen, og skær den i stykker.', 'Skær grøntsagerne i tern, og hak persillen.', 'Bland det hele med olie, citron og salt.']},
{id:'n24-risgryde-kylling',kat:'Ris, korn & grød',navn:'Kylling og ris i én gryde',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['400 g kyllingelår uden ben', '200 g ris', '1 løg', '2 gulerødder', '1 tsk paprika', '5 dl hønsebouillon', '150 g frosne ærter', '1 spsk olie', 'salt'],
 trin:['Brun kyllingen med løg og paprika i olie.', 'Tilsæt ris, gulerødder i tern og bouillon.', 'Læg låg på, og kog ved lav varme i 18 min.', 'Rør ærterne i, og lad det stå 5 min.']},
{id:'n24-quinoa-bowl',kat:'Billigt & sundt',navn:'Quinoa-skål med bønner og avocado',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['150 g quinoa', '1 dåse sorte bønner', '1 avocado', '1 dåse majs', '200 g cherrytomater', '1 lime', '1 dl creme fraiche', 'salt'],
 trin:['Kog quinoaen efter pakken.', 'Skyl bønner og majs.', 'Skær avocado og tomater.', 'Fordel i skåle, og pres lime over.']},
{id:'n24-kartoffelsalat-varm',kat:'Billigt & sundt',navn:'Lun kartoffelsalat med æg',foto:'fotos/retter/v9/d-kartoffelsalat.jpg',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 kg kartofler', '4 æg', '1 rødløg', '2 spsk sennep', '3 spsk olie', '1 spsk eddike', '1 bundt purløg', 'salt', 'peber'],
 trin:['Kog kartofler og æg.', 'Rør sennep, olie, eddike, salt og peber sammen.', 'Vend de lune kartofler i dressingen med hakket rødløg.', 'Kom æg i både og purløg over.']},
{id:'n24-kyllingesalat',kat:'Billigt & sundt',navn:'Stor salat med kylling og croutoner',foto:'fotos/retter/v7/k-asiatisk-salat-med-foraarsloeg.jpg',tid:25,portioner:4,tags:[],
 ing:['300 g kyllingebryst', '1 hjertesalat', '1 agurk', '200 g cherrytomater', '2 skiver brød', '1 dl dressing', '1 spsk olie', 'salt'],
 trin:['Steg kyllingen, og skær den i skiver.', 'Skær brødet i tern, og rist dem i olie.', 'Skær salat og grøntsager.', 'Bland det hele, og kom dressing over.']},
{id:'n24-rodfrugtsalat',kat:'Billigt & sundt',navn:'Bagte rødbeder med linser og feta',foto:'fotos/retter/v4/s-linsesalat.jpg',tid:45,portioner:4,tags:['vegetar'],
 ing:['500 g rødbeder', '150 g grønne linser', '100 g feta', '1 rødløg', '2 spsk olie', '1 spsk eddike', '1 håndfuld spinat', 'salt'],
 trin:['Tænd ovnen på 200 grader, og bag rødbeder i både med olie i 35 min.', 'Kog linserne i 20 min.', 'Bland linser, spinat, rødløg, eddike og salt.', 'Kom rødbeder og smuldret feta over.']},
{id:'n24-grovsalat-tun',kat:'Billigt & sundt',navn:'Pastasalat med tun og majs',foto:'fotos/retter/pasta/tunpastasalat.jpg',tid:20,portioner:4,tags:['billig'],
 ing:['250 g pasta', '1 dåse tun', '1 dåse majs', '1 agurk', '3 spsk mayonnaise', '2 spsk yoghurt', 'salt', 'peber'],
 trin:['Kog pastaen, og skyl den kold.', 'Dræn tun og majs.', 'Skær agurken i tern.', 'Vend det hele med mayonnaise, yoghurt, salt og peber.']},
{id:'n24-hvidkaalswok',kat:'Få ting',navn:'Hvidkål med pølse og kartofler',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['500 g hvidkål', '400 g pølser', '600 g kartofler', '1 spsk olie', 'salt', 'peber'],
 trin:['Kog kartoflerne i tern i 10 min.', 'Steg pølser i skiver i olie.', 'Tilsæt snittet kål, og steg 8 min.', 'Vend kartoflerne i, og krydr.']},
{id:'n24-pasta-bacon-fløde',kat:'Få ting',navn:'Pasta med bacon og fløde',foto:'fotos/retter/v40/pasta-bacon-fløde.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g pasta', '150 g bacon', '2 dl madlavningsfløde', '50 g parmesan', 'peber'],
 trin:['Kog pastaen.', 'Steg baconen sprød.', 'Hæld fløde på panden, og kog op.', 'Vend pastaen i, og drys parmesan og peber over.']},
{id:'n24-kartofler-aeg',kat:'Få ting',navn:'Stegte kartofler med spejlæg',foto:'fotos/retter/biksemad.jpg',tid:25,portioner:4,tags:['billig'],
 ing:['800 g kogte kartofler', '4 æg', '1 løg', '2 spsk smør', 'salt', 'peber'],
 trin:['Skær kartofler og løg i tern.', 'Steg dem i smør, til de er sprøde.', 'Steg spejlæg.', 'Servér æggene på kartoflerne.']},
{id:'n24-ris-boenner',kat:'Få ting',navn:'Ris med bønner og salsa',foto:'fotos/retter/chili.jpg',tid:20,portioner:4,tags:['vegetar', 'billig'],
 ing:['150 g ris', '1 dåse kidneybønner', '1 dl salsa', '1 tsk spidskommen', 'salt'],
 trin:['Kog risene.', 'Varm bønnerne med spidskommen og salsa.', 'Vend dem med risene, og smag til med salt.']},
{id:'n24-kyllingeboller',kat:'Kød & fars',navn:'Kyllingefrikadeller med ris og karrysovs',foto:'fotos/retter/frikadeller.jpg',tid:40,portioner:4,tags:[],
 ing:['500 g hakket kylling', '1 æg', '3 spsk rasp', '1 løg', '150 g ris', '2 tsk karry', '3 dl madlavningsfløde', '2 spsk olie', 'salt'],
 trin:['Rør fars med æg, rasp, revet løg og salt.', 'Steg frikadeller i olie 4 min. på hver side.', 'Kog risene.', 'Varm fløde med karry, og servér som sovs.']},
{id:'n24-bolognese-lasagne-pande',kat:'Pasta & nudler',navn:'Lasagne på panden',foto:'fotos/retter/lasagne.jpg',tid:35,portioner:4,tags:[],
 ing:['400 g hakket oksekød', '8 lasagneplader', '1 dåse hakkede tomater', '1 løg', '2 dl madlavningsfløde', '100 g revet mozzarella', '1 tsk oregano', 'salt'],
 trin:['Brun kød og løg i en stor pande.', 'Tilsæt tomat, 3 dl vand og oregano.', 'Bræk pladerne i stykker, og tryk dem ned i sovsen. Kog under låg i 15 min.', 'Hæld fløde over, drys ost på, og lad den smelte under låg.']},
{id:'n24-pasta-tomat-kylling',kat:'Pasta & nudler',navn:'Pasta med kylling i tomatsovs',foto:'fotos/retter/pasta/arrabbiata.jpg',tid:25,portioner:4,tags:[],
 ing:['300 g pasta', '300 g kyllingebryst', '1 dåse hakkede tomater', '1 løg', '2 fed hvidløg', '1 tsk basilikum', '1 spsk olie', 'parmesan', 'salt'],
 trin:['Kog pastaen.', 'Steg kylling, løg og hvidløg i olie.', 'Tilsæt tomat og basilikum, og simr 10 min.', 'Vend pastaen i, og drys parmesan over.']},
{id:'n24-pastagratin-groent',kat:'Pasta & nudler',navn:'Pastagratin med grøntsager og ost',foto:'fotos/retter/pasta/kyllingfad.jpg',tid:40,portioner:4,tags:['vegetar'],
 ing:['300 g pasta', '1 broccoli', '1 squash', '3 dl madlavningsfløde', '150 g revet ost', '1 tsk oregano', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader, og kog pastaen næsten mør.', 'Skær grøntsagerne i små stykker.', 'Bland pasta, grønt, fløde, halvdelen af osten og krydderier i et fad.', 'Drys resten af osten på, og bag i 20 min.']},
{id:'n24-nudler-groent-hurtig',kat:'Wok',navn:'Nudler med grøntsager og soja',foto:'fotos/retter/v4/w-aegnudler.jpg',tid:15,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['250 g nudler', '1 pose frosne wokgrøntsager', '3 spsk sojasovs', '1 spsk sød chilisovs', '1 spsk olie', '2 æg'],
 trin:['Kog nudlerne.', 'Steg grøntsagerne i olie i 5 min.', 'Skub dem til siden, og rør æggene i.', 'Vend nudler, soja og chilisovs i.']},
{id:'n24-wok-oksekoed-nudler',kat:'Wok',navn:'Oksekød med nudler og sød chili',foto:'fotos/retter/pasta/oksenudler.jpg',tid:25,portioner:4,tags:[],
 ing:['300 g oksekød i strimler', '250 g nudler', '1 peberfrugt', '1 løg', '3 spsk sød chilisovs', '2 spsk sojasovs', '1 spsk olie'],
 trin:['Kog nudlerne.', 'Steg kødet hurtigt ved høj varme, og tag det af.', 'Steg løg og peberfrugt 3 min.', 'Vend kød, nudler, chilisovs og soja i.']},
{id:'n24-chokomousse',kat:'Kage & dessert',navn:'Chokolademousse',foto:'fotos/retter/v40/chokomousse.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['150 g mørk chokolade', '3 æg', '2 dl piskefløde', '2 spsk sukker'],
 trin:['Smelt chokoladen, og lad den køle lidt af.', 'Pisk æggeblommer med sukker, og rør chokoladen i.', 'Pisk fløden og hviderne hver for sig, og vend dem forsigtigt i.', 'Stil på køl i mindst 2 timer.']},
{id:'n24-pandekage-is',kat:'Kage & dessert',navn:'Bær med vaniljeis',foto:'',tid:5,portioner:4,tags:['hurtig'],
 ing:['400 g frosne bær', '1 l vaniljeis', '1 spsk sukker'],
 trin:['Varm bærrene med sukker i en gryde i 3 min.', 'Kom is i skåle.', 'Hæld de lune bær over.']},
{id:'n24-frugtsalat',kat:'Kage & dessert',navn:'Frugtsalat med yoghurt',foto:'fotos/retter/v40/frugtsalat.jpg',tid:10,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['2 æbler', '2 bananer', '2 appelsiner', '200 g vindruer', '3 dl yoghurt', '1 spsk honning'],
 trin:['Skær frugten i mundrette stykker.', 'Bland det i en skål.', 'Rør yoghurt med honning, og servér til.']},
{id:'n24-trifli',kat:'Kage & dessert',navn:'Hurtig trifli med makroner og bær',foto:'fotos/retter/v40/trifli.jpg',tid:15,portioner:4,tags:['hurtig'],
 ing:['100 g makroner', '300 g bær', '3 dl piskefløde', '2 dl vaniljecreme'],
 trin:['Knus makronerne, og kom dem i bunden af glas.', 'Kom bær over.', 'Pisk fløden, og vend den med vaniljecremen.', 'Kom cremen over bærrene, og pynt med bær.']},
{id:'n24-groed-ris-kanel',kat:'Kage & dessert',navn:'Ris med kanel og æblemos',foto:'fotos/retter/risengrod.jpg',tid:40,portioner:4,tags:['billig'],
 ing:['150 g grødris', '1 l mælk', '2 dl æblemos', '1 tsk kanel', '1 spsk sukker', '1 knivspids salt'],
 trin:['Kog risene i lidt vand 2 min., og tilsæt mælken.', 'Kog ved lav varme i 35 min. under omrøring.', 'Smag til med salt.', 'Servér med æblemos, kanel og sukker.']},
{id:'n24-kakaokage-krus',kat:'Bagning & kager',navn:'Hurtig kage i krus (mikroovn)',foto:'fotos/retter/v9/bg-chokoladekage.jpg',tid:5,portioner:4,tags:['hurtig'],
 ing:['4 spsk hvedemel', '3 spsk sukker', '2 spsk kakao', '3 spsk mælk', '2 spsk olie', '1 knivspids bagepulver'],
 trin:['Rør alle ting sammen i et stort krus.', 'Kør det i mikroovnen 70–90 sekunder.', 'Lad kagen køle et minut, før du spiser den.']},
{id:'n24-havreboller',kat:'Bagning & kager',navn:'Havreboller',foto:'fotos/retter/v9/bg-grovboller.jpg',tid:90,portioner:4,tags:['billig'],
 ing:['25 g gær', '4 dl lunkent vand', '2 dl havregryn', '1 tsk salt', '600 g hvedemel', '1 spsk olie'],
 trin:['Rør gæren ud i vandet.', 'Tilsæt havregryn, salt, olie og mel, og ælt dejen.', 'Lad den hæve i 45 min., og form 16 boller.', 'Lad dem hæve 20 min., og bag ved 220 grader i 15 min.']},
{id:'n24-aeblekage-hurtig',kat:'Bagning & kager',navn:'Æblekage i bradepande',foto:'fotos/retter/v4/d-aeblekage.jpg',tid:50,portioner:4,tags:['billig'],
 ing:['250 g smør', '250 g sukker', '4 æg', '250 g hvedemel', '2 tsk bagepulver', '4 æbler', '1 tsk kanel'],
 trin:['Tænd ovnen på 180 grader.', 'Pisk smør og sukker, og rør æggene i et ad gangen.', 'Rør mel og bagepulver i, og bred dejen ud i en bradepande med bagepapir.', 'Læg æbleskiver på, drys kanel over, og bag i 30 min.']},
{id:'n24-smoothie-aeble',kat:'Smoothies',navn:'Æble-banan-smoothie',foto:'fotos/retter/v4/sm-groen.jpg',tid:5,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['2 æbler', '1 banan', '2 dl yoghurt', '1 dl æblejuice', 'isterninger'],
 trin:['Skær æbler og banan i stykker.', 'Blend det hele, til det er glat.']},
{id:'n24-smoothie-havre',kat:'Smoothies',navn:'Havre-smoothie med bær',foto:'fotos/retter/v4/sm-blaabaer.jpg',tid:5,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['1 dl havregryn', '200 g frosne bær', '1 banan', '3 dl mælk'],
 trin:['Blend havregryn med mælken først.', 'Tilsæt bær og banan, og blend igen.']},
{id:'n24-tzatziki',kat:'Sovser',navn:'Tzatziki',foto:'fotos/retter/v40/tzatziki.jpg',tid:10,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['1 agurk', '3 dl græsk yoghurt', '1 fed hvidløg', '1 spsk olie', 'salt'],
 trin:['Riv agurken, og pres vandet fra.', 'Rør den med yoghurt, revet hvidløg og olie.', 'Smag til med salt.']},
{id:'n24-guacamole',kat:'Sovser',navn:'Guacamole',foto:'fotos/retter/v40/guacamole.jpg',tid:10,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['2 avocadoer', '1 lime', '1 tomat', '½ rødløg', 'salt'],
 trin:['Mos avocadoerne.', 'Rør limesaft, hakket tomat og rødløg i.', 'Smag til med salt.']},
{id:'n24-sennepssovs',kat:'Sovser',navn:'Sennepssovs',foto:'',tid:10,portioner:4,tags:['hurtig'],
 ing:['2 spsk smør', '2 spsk mel', '4 dl mælk', '2 spsk sennep', 'salt', 'peber'],
 trin:['Smelt smørret, og rør melet i.', 'Rør mælken i lidt ad gangen, og kog 3 min.', 'Rør sennep i, og smag til.']},
{id:'n24-frikadeller-bagt',kat:'Danske klassikere',navn:'Frikadeller i ovn med kartoffelsalat',foto:'fotos/retter/v9/std-frikadeller.jpg',tid:45,portioner:4,tags:[],
 ing:['500 g hakket svine- og kalvekød', '1 løg', '1 æg', '1 dl mælk', '3 spsk mel', '1 kg kartofler', '2 dl creme fraiche', 'purløg', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Rør farsen med revet løg, æg, mælk, mel, salt og peber, og form frikadeller.', 'Bag dem på en plade i 25 min.', 'Kog kartoflerne, og vend dem kolde med creme fraiche og purløg.']},
{id:'n24-skipperlabskovs',kat:'Danske klassikere',navn:'Skipperlabskovs',foto:'fotos/retter/v4/d-labskovs.jpg',tid:90,portioner:4,tags:[],
 ing:['600 g oksebryst eller grydesteg', '1 kg kartofler', '2 løg', '2 laurbærblade', '10 hele peberkorn', '1 l vand', 'purløg', 'rugbrød', 'rødbeder', 'salt'],
 trin:['Skær kødet i tern, og brun det med løg.', 'Tilsæt vand, laurbær og peber, og kog i 1 time.', 'Tilsæt kartofler i tern, og kog, til de går i stykker.', 'Smag til med salt, og servér med purløg, rugbrød og rødbeder.']},
{id:'n24-hakkedreng',kat:'Danske klassikere',navn:'Hakkedreng med bløde løg',foto:'fotos/retter/v3/std-hakkeboef.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '3 løg', '800 g kartofler', '2 spsk smør', '3 dl bouillon', '1 spsk maizena', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Form 4 bøffer, og steg dem i smør. Tag dem af.', 'Steg løgene bløde i panden, tilsæt bouillon, og jævn med maizena.', 'Læg bøfferne i sovsen, og servér med kartofler.']},
{id:'n24-kartoffelmad-aeg',kat:'Danske klassikere',navn:'Æg og tomat på rugbrød',foto:'fotos/retter/v4/f-aegrugbroed.jpg',tid:15,portioner:4,tags:['hurtig', 'billig'],
 ing:['4 æg', '3 tomater', '8 skiver rugbrød', '2 spsk mayonnaise', 'karse', 'salt', 'peber'],
 trin:['Kog æggene i 9 min.', 'Smør rugbrødet med mayonnaise.', 'Læg skiver af æg og tomat på.', 'Drys karse, salt og peber over.']},
{id:'n24-vaniljekranse',kat:'Julebag',navn:'Vaniljekranse',foto:'fotos/retter/v40/vaniljekranse.jpg',tid:60,portioner:4,tags:[],
 ing:['250 g hvedemel', '200 g smør', '150 g sukker', '50 g mandler', '1 æg', '1 vaniljestang'],
 trin:['Hak mandlerne meget fint.', 'Ælt alle ting sammen til en dej, og lad den hvile koldt i 30 min.', 'Sprøjt dejen gennem en kødhakker med stjerneskive eller en sprøjtepose, og form små kranse.', 'Bag ved 200 grader i 6–8 min., til de er lysegyldne i kanten.']},
{id:'n24-brunkager',kat:'Julebag',navn:'Brunkager',foto:'',tid:60,portioner:4,tags:[],
 ing:['125 g smør', '125 g sukker', '1 dl mørk sirup', '50 g mandler', '1 tsk kanel', '1 tsk ingefær', '½ tsk nelliker', '1 tsk potaske', '1 spsk vand', '375 g hvedemel'],
 trin:['Smelt smør, sukker og sirup, og lad det køle lidt af.', 'Rør hakkede mandler, krydderier og potaske opløst i vand i.', 'Ælt melet i, form dejen til pølser, og læg dem på køl natten over.', 'Skær tynde skiver, og bag ved 200 grader i 5–6 min.']},
{id:'n24-honningkager',kat:'Julebag',navn:'Honningkager med glasur',foto:'fotos/retter/v40/honningkager.jpg',tid:90,portioner:4,tags:[],
 ing:['250 g honning', '100 g sukker', '50 g smør', '1 æg', '2 tsk kanel', '1 tsk ingefær', '1 tsk nelliker', '1 tsk natron', '450 g hvedemel', '200 g flormelis', '1 æggehvide'],
 trin:['Varm honning, sukker og smør, til sukkeret er smeltet, og lad det køle af.', 'Rør æg, krydderier, natron og mel i, og lad dejen hvile koldt i 1 time.', 'Rul dejen ud, stik figurer ud, og bag ved 180 grader i 8–10 min.', 'Rør flormelis med æggehvide, og pynt kagerne, når de er kolde.']},
{id:'n24-peberkagehus',kat:'Julebag',navn:'Peberkagehus',foto:'fotos/retter/v40/peberkagehus.jpg',tid:180,portioner:4,tags:[],
 ing:['1 portion honningkagedej', '300 g flormelis', '1 æggehvide', 'slik til pynt'],
 trin:['Tegn skabeloner til vægge, gavle og tag på karton.', 'Rul dejen ud, skær delene ud, og bag ved 180 grader i 10–12 min. Lad dem køle helt.', 'Rør flormelis og æggehvide til en tyk glasur.', 'Lim huset sammen med glasuren, lad det tørre, og pynt med slik.']},
{id:'n24-kanelstjerner',kat:'Julebag',navn:'Kanelstjerner',foto:'fotos/retter/v40/kanelstjerner.jpg',tid:60,portioner:4,tags:[],
 ing:['250 g mandler', '200 g flormelis', '2 æggehvider', '2 tsk kanel', '1 tsk citronsaft'],
 trin:['Mal mandlerne fint.', 'Pisk æggehviderne stive med flormelis og citron. Gem 4 spsk til pynt.', 'Rør mandler og kanel i, rul dejen ud mellem bagepapir, og stik stjerner ud.', 'Pensl med det gemte skum, og bag ved 150 grader i 10–12 min.']},
{id:'n24-mandelsnitter',kat:'Julebag',navn:'Mandelsnitter',foto:'',tid:45,portioner:4,tags:[],
 ing:['150 g hvedemel', '100 g smør', '50 g sukker', '1 æg', '50 g hakkede mandler', '2 spsk perlesukker'],
 trin:['Ælt mel, smør, sukker og æggeblomme sammen.', 'Rul dejen til lange stænger, og tryk dem flade.', 'Pensl med æggehvide, og drys mandler og perlesukker på.', 'Bag ved 200 grader i 10 min., og skær dem på skrå, mens de er lune.']},
{id:'n24-sirupskager',kat:'Julebag',navn:'Sirupskager (tynde)',foto:'',tid:60,portioner:4,tags:[],
 ing:['125 g smør', '125 g sukker', '1 dl lys sirup', '1 tsk kanel', '1 tsk ingefær', '1 tsk natron', '300 g hvedemel'],
 trin:['Smelt smør, sukker og sirup.', 'Rør krydderier, natron og mel i, og lad dejen hvile koldt natten over.', 'Rul dejen meget tyndt ud, og stik små kager ud.', 'Bag ved 200 grader i 4–5 min.']},
{id:'n24-fedtebroed',kat:'Julebag',navn:'Sprøde fedtebrød',foto:'',tid:45,portioner:4,tags:[],
 ing:['250 g smør', '300 g hvedemel', '100 g sukker', '1 tsk vaniljesukker', '1 æg', '2 spsk perlesukker'],
 trin:['Ælt smør, mel, sukker og vaniljesukker sammen.', 'Rul dejen til pølser, og vend dem i sammenpisket æg og perlesukker.', 'Skær skiver på 1 cm.', 'Bag ved 190 grader i 10 min.']},
{id:'n24-julestjerner',kat:'Julebag',navn:'Julestjerner af butterdej',foto:'',tid:40,portioner:4,tags:[],
 ing:['1 pakke butterdej (8 plader)', '100 g blommemos eller syltetøj', '1 æg', '2 spsk flormelis'],
 trin:['Skær hver plade i to firkanter.', 'Snit ind fra hjørnerne mod midten, og kom en klat blommemos i midten.', 'Fold hvert andet hjørne ind mod midten, så der kommer en stjerne, og pensl med æg.', 'Bag ved 200 grader i 12–15 min., og drys flormelis over.']},
{id:'n24-marcipankonfekt',kat:'Julebag',navn:'Konfekt med marcipan og nougat',foto:'',tid:45,portioner:4,tags:[],
 ing:['400 g marcipan', '200 g nougat', '100 g dadler', '50 g hasselnødder', '200 g mørk chokolade'],
 trin:['Ælt marcipanen blød, og form små kugler eller pølser.', 'Kom et stykke nougat, en dadel eller en nød i hver.', 'Smelt chokoladen over vandbad.', 'Dyp konfekten halvt i chokoladen, og lad den stivne på bagepapir.']},
{id:'n24-kransekagestykker',kat:'Julebag',navn:'Kransekagestykker',foto:'',tid:60,portioner:4,tags:[],
 ing:['500 g marcipan (60 %)', '125 g sukker', '1 æggehvide', '100 g mørk chokolade'],
 trin:['Ælt marcipan, sukker og æggehvide til en jævn masse.', 'Rul den til stænger på 2 cm, og skær dem i 5 cm stykker.', 'Bag på bagepapir ved 200 grader i 10–12 min., til de er gyldne.', 'Dyp enderne i smeltet chokolade.']},
{id:'n24-julehavregrynskugler',kat:'Julebag',navn:'Juleknas med havregryn og chokolade',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:30,portioner:4,tags:[],
 ing:['200 g havregryn', '100 g smør', '100 g sukker', '3 spsk kakao', '2 spsk kaffe eller mælk', '1 tsk vaniljesukker', 'kokosmel', 'rødt og grønt krymmel'],
 trin:['Rør smør, sukker, kakao og vaniljesukker sammen.', 'Rør havregryn og kaffe eller mælk i.', 'Form små kugler.', 'Rul halvdelen i kokos og resten i krymmel.']},
{id:'n24-julesovs',kat:'Julemad',navn:'Julesovs til and eller flæskesteg',foto:'fotos/retter/v4/so-brun.jpg',tid:20,portioner:4,tags:[],
 ing:['5 dl sky fra stegen', '2 spsk mel', '1 dl vand', '1 dl fløde', '1 spsk ribsgelé', 'kulør', 'salt', 'peber'],
 trin:['Skum fedtet af skyen, og kog den op.', 'Ryst mel og vand sammen, og pisk det i.', 'Kog sovsen 5 min., og tilsæt fløde og ribsgelé.', 'Smag til med salt, peber og lidt kulør.']},
{id:'n24-waldorfsalat',kat:'Julemad',navn:'Waldorfsalat',foto:'fotos/retter/v40/waldorfsalat.jpg',tid:20,portioner:4,tags:['vegetar'],
 ing:['2 æbler', '3 stænger bladselleri', '100 g vindruer', '50 g valnødder', '2 dl piskefløde', '2 spsk mayonnaise', '1 spsk sukker'],
 trin:['Skær æbler og selleri i små tern, og halver druerne.', 'Pisk fløden let, og rør mayonnaise og sukker i.', 'Vend frugt, selleri og hakkede valnødder i.']},
{id:'n24-julesild',kat:'Julemad',navn:'Karrysild til julefrokost',foto:'',tid:20,portioner:4,tags:[],
 ing:['1 glas marinerede sild', '2 dl creme fraiche', '2 spsk mayonnaise', '2 tsk karry', '1 æble', '1 lille løg', '4 skiver rugbrød'],
 trin:['Lad sildene dryppe af, og skær dem i stykker.', 'Rør creme fraiche, mayonnaise og karry sammen.', 'Vend sild, æble i tern og hakket løg i.', 'Stil på køl i 2 timer, og servér på rugbrød.']},
{id:'n24-ribbensteg-let',kat:'Julemad',navn:'Ribbensteg i ovn',foto:'fotos/retter/v9/d-flaeskesteg.jpg',tid:150,portioner:4,tags:[],
 ing:['1,5 kg ribbensteg', '1 spsk groft salt', '1 tsk peber', '6 laurbærblade', '5 dl vand'],
 trin:['Tænd ovnen på 200 grader.', 'Gnid salt og peber ned i sværen, og stik laurbærblade ind.', 'Steg ribbenstegen med vand i bradepanden i ca. 2 timer.', 'Lad den hvile 15 min., før den skæres ud.']},
{id:'n24-gloegg',kat:'Julemad',navn:'Gløgg uden alkohol',foto:'',tid:20,portioner:4,tags:['vegetar'],
 ing:['1 l ribssaft eller kirsebærsaft', '2 dl appelsinjuice', '2 kanelstænger', '6 nelliker', '4 kardemommekapsler', '1 stk ingefær', '100 g rosiner', '50 g hakkede mandler'],
 trin:['Kom saft, juice og krydderier i en gryde.', 'Varm det op uden at koge, og lad det trække i 15 min.', 'Si krydderierne fra.', 'Servér varm med rosiner og mandler.']},
{id:'n24-pebernoedder-hvide',kat:'Julebag',navn:'Hvide pebernødder',foto:'fotos/retter/v9/d-pebernoedder.jpg',tid:60,portioner:4,tags:[],
 ing:['250 g hvedemel', '125 g smør', '125 g sukker', '1 dl fløde', '1 tsk kardemomme', '1 tsk hjortetakssalt'],
 trin:['Ælt alle ting sammen til en jævn dej.', 'Rul dejen til tynde pølser, og skær små stykker.', 'Læg dem på bagepapir.', 'Bag ved 200 grader i 8–10 min.']},
{id:'n24-julekage-gaer',kat:'Julebag',navn:'Julekage med sukat og rosiner',foto:'',tid:120,portioner:4,tags:[],
 ing:['50 g gær', '2,5 dl lunken mælk', '100 g smør', '75 g sukker', '1 æg', '1 tsk kardemomme', '500 g hvedemel', '100 g rosiner', '75 g sukat', '1 æg til pensling'],
 trin:['Rør gæren ud i mælken, og tilsæt smeltet smør, sukker, æg og kardemomme.', 'Ælt mel, rosiner og sukat i, og lad dejen hæve i 1 time.', 'Form en rund kage, læg den i en form, og lad den hæve 30 min.', 'Pensl med æg, og bag ved 190 grader i ca. 35 min.']},
{id:'n24-chokoladetrifli-jul',kat:'Julebag',navn:'Julekugler af kage og chokolade',foto:'',tid:40,portioner:4,tags:[],
 ing:['300 g kagerester (fx brownie eller sandkage)', '100 g flødeost', '150 g mørk chokolade', 'krymmel'],
 trin:['Smuldr kagen, og ælt den med flødeosten.', 'Form små kugler, og læg dem på køl i 20 min.', 'Smelt chokoladen.', 'Dyp kuglerne, og drys krymmel over.']},
{id:'n24-julemuffins',kat:'Julebag',navn:'Julemuffins med kanel og æble',foto:'fotos/retter/v7/k-aeblemuffins-med-abrikoser.jpg',tid:40,portioner:4,tags:[],
 ing:['250 g hvedemel', '150 g sukker', '2 tsk bagepulver', '2 tsk kanel', '1 tsk kardemomme', '2 æg', '1 dl olie', '2 dl mælk', '2 æbler'],
 trin:['Tænd ovnen på 200 grader.', 'Bland mel, sukker, bagepulver og krydderier.', 'Rør æg, olie og mælk i, og vend æbler i små tern i.', 'Fyld 12 muffinforme, og bag i 18–20 min.']}
]);
Object.assign(CA_PRIS,{"n24-laks-ovn": 58.0, "n24-torsk-pande": 52.0, "n24-fiskefrikadeller2": 34.0, "n24-fiskegratin": 48.0, "n24-rejer-ris": 45.0, "n24-makrel-salat": 22.0, "n24-tun-boffer": 30.0, "n24-laks-teriyaki": 60.0, "n24-fiskesuppe-tomat": 50.0, "n24-rejecocktail": 40.0, "n24-sej-rodfrugter": 38.0, "n24-fisk-karry": 48.0, "n24-kartoffelsuppe-bacon": 26.0, "n24-aertesuppe": 22.0, "n24-broccolisuppe": 28.0, "n24-svampesuppe": 30.0, "n24-hoensekoedsuppe-ris": 32.0, "n24-graeskarsuppe": 28.0, "n24-minestrone-boenner": 24.0, "n24-tomatsuppe-fyld": 36.0, "n24-hvidloegssuppe": 20.0, "n24-linsesuppe-gul": 16.0, "n24-groent-gryde": 22.0, "n24-vegetar-chili": 24.0, "n24-ovngrontsager-feta": 32.0, "n24-spinat-ricotta-taerte": 36.0, "n24-blomkaal-ovn": 26.0, "n24-falafelbowl": 40.0, "n24-svampestroganoff": 34.0, "n24-linsefrikadeller": 24.0, "n24-kartoffelgratin": 28.0, "n24-hakkeboeffer-loeg": 40.0, "n24-kyllingelaar": 34.0, "n24-svinemoerbrad-svampe": 60.0, "n24-kyllingespyd": 44.0, "n24-kebabfars": 38.0, "n24-paprikagryde": 40.0, "n24-pitabroed-kylling": 38.0, "n24-ovnpoelser": 26.0, "n24-kyllingeburger": 44.0, "n24-pizza-pande": 32.0, "n24-toast-hawaii": 24.0, "n24-tacos-fisk": 46.0, "n24-burrito": 42.0, "n24-enchilada-kylling": 46.0, "n24-nachos-ovn": 30.0, "n24-quesadilla-kylling": 34.0, "n24-aeggemuffins": 20.0, "n24-aeg-curry": 18.0, "n24-french-toast": 14.0, "n24-omelet-groent": 20.0, "n24-aeg-tomat": 16.0, "n24-risotto-aerter": 30.0, "n24-byggrod": 10.0, "n24-bulgursalat": 36.0, "n24-risgryde-kylling": 32.0, "n24-quinoa-bowl": 36.0, "n24-kartoffelsalat-varm": 20.0, "n24-kyllingesalat": 40.0, "n24-rodfrugtsalat": 30.0, "n24-grovsalat-tun": 26.0, "n24-hvidkaalswok": 20.0, "n24-pasta-bacon-fl\u00f8de": 26.0, "n24-kartofler-aeg": 14.0, "n24-ris-boenner": 16.0, "n24-kyllingeboller": 36.0, "n24-bolognese-lasagne-pande": 38.0, "n24-pasta-tomat-kylling": 34.0, "n24-pastagratin-groent": 30.0, "n24-nudler-groent-hurtig": 20.0, "n24-wok-oksekoed-nudler": 48.0, "n24-chokomousse": 28.0, "n24-pandekage-is": 24.0, "n24-frugtsalat": 20.0, "n24-trifli": 30.0, "n24-groed-ris-kanel": 14.0, "n24-kakaokage-krus": 6.0, "n24-havreboller": 12.0, "n24-aeblekage-hurtig": 28.0, "n24-smoothie-aeble": 10.0, "n24-smoothie-havre": 10.0, "n24-tzatziki": 12.0, "n24-guacamole": 20.0, "n24-sennepssovs": 8.0, "n24-frikadeller-bagt": 38.0, "n24-skipperlabskovs": 44.0, "n24-hakkedreng": 38.0, "n24-kartoffelmad-aeg": 14.0, "n24-vaniljekranse": 28.0, "n24-brunkager": 22.0, "n24-honningkager": 30.0, "n24-peberkagehus": 45.0, "n24-kanelstjerner": 32.0, "n24-mandelsnitter": 24.0, "n24-sirupskager": 18.0, "n24-fedtebroed": 20.0, "n24-julestjerner": 26.0, "n24-marcipankonfekt": 48.0, "n24-kransekagestykker": 46.0, "n24-julehavregrynskugler": 20.0, "n24-julesovs": 14.0, "n24-waldorfsalat": 28.0, "n24-julesild": 26.0, "n24-ribbensteg-let": 60.0, "n24-gloegg": 30.0, "n24-pebernoedder-hvide": 16.0, "n24-julekage-gaer": 32.0, "n24-chokoladetrifli-jul": 30.0, "n24-julemuffins": 22.0});
// Slankemad og billige retter
STD_OPSKRIFTER.push(...[
{id:'n24-let-kyllingsalat',kat:'Slankemad',navn:'Kyllingesalat med citron og grønt',foto:'fotos/retter/v7/k-asiatisk-salat-med-foraarsloeg.jpg',tid:20,portioner:4,tags:['let'],
 ing:['300 g kyllingebryst', '1 hjertesalat', '1 agurk', '200 g cherrytomater', '1 rødløg', '1 citron', '1 spsk olie', 'salt', 'peber'],
 trin:['Steg kyllingen i lidt olie 5–6 min. på hver side, og skær den i skiver.', 'Skær salat, agurk, tomater og rødløg.', 'Rør citronsaft, olie, salt og peber til en dressing.', 'Bland det hele.']},
{id:'n24-let-torsk-groent',kat:'Slankemad',navn:'Dampet torsk med grøntsager',foto:'fotos/retter/v4/s-torsk.jpg',tid:25,portioner:4,tags:['let'],
 ing:['400 g torskefilet', '1 broccoli', '2 gulerødder', '1 squash', '1 citron', '1 tsk dild', 'salt', 'peber'],
 trin:['Skær grøntsagerne i stykker, og læg dem i en gryde med 1 dl vand.', 'Læg fisken ovenpå med salt, peber og dild.', 'Læg låg på, og damp i 10–12 min.', 'Servér med citron.']},
{id:'n24-let-groentsagssuppe',kat:'Slankemad',navn:'Stor grøntsagssuppe',foto:'fotos/retter/v4/s-minestrone.jpg',tid:35,portioner:4,tags:['let', 'vegetar', 'billig'],
 ing:['2 gulerødder', '1 porre', '½ hvidkål', '2 stænger selleri', '1 dåse hakkede tomater', '1,5 l grøntsagsbouillon', '1 tsk timian', 'salt', 'peber'],
 trin:['Skær alle grøntsager i små stykker.', 'Kom dem i en gryde med tomat, bouillon og timian.', 'Kog i 25 min.', 'Smag til med salt og peber.']},
{id:'n24-let-kaalsuppe',kat:'Slankemad',navn:'Kålsuppe med kylling',foto:'fotos/retter/ny/kaalsuppe.jpg',tid:35,portioner:4,tags:['let', 'billig'],
 ing:['200 g kyllingebryst', '½ hvidkål', '2 gulerødder', '1 løg', '1 dåse hakkede tomater', '1,2 l hønsebouillon', '1 tsk paprika', 'salt'],
 trin:['Svits løg og paprika i en gryde uden fedtstof med lidt vand.', 'Tilsæt kål, gulerødder, tomat og bouillon.', 'Kom kyllingen i små tern i, og kog i 25 min.', 'Smag til med salt.']},
{id:'n24-let-omelet',kat:'Slankemad',navn:'Omelet med spinat og tomat',foto:'fotos/retter/omelet.jpg',tid:15,portioner:4,tags:['let', 'vegetar', 'hurtig'],
 ing:['4 æg', '100 g spinat', '2 tomater', '1 tsk olie', 'salt', 'peber'],
 trin:['Pisk æggene med salt og peber.', 'Lad spinaten falde sammen på en pande med olien.', 'Hæld æggene over, og kom tomat i skiver på.', 'Steg under låg ved lav varme i 5–6 min.']},
{id:'n24-let-kalkun-wok',kat:'Slankemad',navn:'Wok med kalkun og grøntsager',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g kalkunbryst', '1 pose frosne wokgrøntsager', '2 spsk sojasovs', '1 tsk revet ingefær', '1 fed hvidløg', '1 tsk olie'],
 trin:['Skær kalkunen i strimler.', 'Steg den ved høj varme i olien i 4 min.', 'Tilsæt grøntsager, ingefær og hvidløg, og steg 5 min.', 'Smag til med sojasovs.']},
{id:'n24-let-linsegryde',kat:'Slankemad',navn:'Linsegryde med tomat og spinat',foto:'',tid:35,portioner:4,tags:['let', 'vegetar', 'billig'],
 ing:['200 g røde linser', '1 løg', '2 gulerødder', '1 dåse hakkede tomater', '1 tsk karry', '100 g spinat', '7 dl vand', 'salt'],
 trin:['Svits løg og gulerødder med karry i lidt vand.', 'Tilsæt linser, tomat og vand.', 'Kog i 20 min.', 'Rør spinaten i, og smag til med salt.']},
{id:'n24-let-kyllingegryde',kat:'Slankemad',navn:'Kyllingegryde med peberfrugt og blomkålsris',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['400 g kyllingebryst', '2 peberfrugter', '1 løg', '1 dåse hakkede tomater', '1 tsk paprika', '1 blomkål', '1 tsk olie', 'salt'],
 trin:['Brun kyllingen i tern i olien.', 'Tilsæt løg, peberfrugt, paprika og tomat, og simr i 15 min.', 'Riv blomkålen groft, og steg den 5 min. på en pande som \'ris\'.', 'Servér gryden på blomkålsrisen.']},
{id:'n24-let-tun-salat',kat:'Slankemad',navn:'Tunsalat med bønner og æg',foto:'',tid:15,portioner:4,tags:['let', 'hurtig', 'billig'],
 ing:['1 dåse tun i vand', '1 dåse hvide bønner', '2 æg', '1 hjertesalat', '1 rødløg', '1 citron', 'salt', 'peber'],
 trin:['Kog æggene i 9 min.', 'Dræn tun og bønner.', 'Skær salat og rødløg.', 'Bland det hele med citron, salt og peber, og kom æg i både over.']},
{id:'n24-let-laks-asparges',kat:'Slankemad',navn:'Laks i ovn med grønne bønner',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['400 g laksefilet', '400 g grønne bønner', '1 citron', '1 tsk dild', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Læg bønner og laks i et fad.', 'Krydr med citron, dild, salt og peber.', 'Bag i 15 min.']},
{id:'n24-let-kyllingebryst-ovn',kat:'Slankemad',navn:'Kyllingebryst med ovngrøntsager',foto:'fotos/retter/v7/k-grillet-kyllingebryst.jpg',tid:40,portioner:4,tags:['let'],
 ing:['400 g kyllingebryst', '1 squash', '1 peberfrugt', '1 rødløg', '200 g cherrytomater', '1 spsk olie', '1 tsk oregano', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Skær grøntsagerne i stykker, og vend dem med olie og oregano.', 'Læg kyllingen ovenpå med salt og peber.', 'Bag i 25–30 min., til kyllingen er gennemstegt.']},
{id:'n24-let-skyr-baer',kat:'Slankemad',navn:'Skyr med bær og havregryn',foto:'fotos/retter/v4/s-overnight.jpg',tid:5,portioner:4,tags:['let', 'hurtig', 'vegetar'],
 ing:['4 dl skyr naturel', '200 g bær', '4 spsk havregryn', '1 tsk kanel'],
 trin:['Kom skyr i skåle.', 'Kom bær og havregryn over.', 'Drys kanel på.']},
{id:'n24-let-hytteost-mad',kat:'Slankemad',navn:'Rugbrød med hytteost og tomat',foto:'',tid:5,portioner:4,tags:['let', 'hurtig', 'vegetar'],
 ing:['4 skiver rugbrød', '200 g hytteost', '2 tomater', '½ agurk', 'purløg', 'peber'],
 trin:['Kom hytteost på rugbrødet.', 'Læg skiver af tomat og agurk på.', 'Drys purløg og peber over.']},
{id:'n24-let-blomkaalsmos',kat:'Slankemad',navn:'Frikadeller af kylling med blomkålsmos',foto:'',tid:40,portioner:4,tags:['let'],
 ing:['400 g hakket kylling', '1 æg', '1 løg', '2 spsk havregryn', '1 blomkål', '1 dl mælk', '1 tsk olie', 'salt', 'peber'],
 trin:['Rør farsen med æg, revet løg, havregryn, salt og peber.', 'Steg små frikadeller i olien 4 min. på hver side.', 'Kog blomkålen mør, og mos den med mælk, salt og peber.', 'Servér med salat eller gulerødder.']},
{id:'n24-let-chili',kat:'Slankemad',navn:'Let chili med kalkun og bønner',foto:'fotos/retter/chili.jpg',tid:35,portioner:4,tags:['let'],
 ing:['400 g hakket kalkun', '1 dåse kidneybønner', '2 dåser hakkede tomater', '1 løg', '1 peberfrugt', '2 tsk chilikrydderi', '1 tsk spidskommen', 'salt'],
 trin:['Brun kalkunen med løg i en gryde uden fedt.', 'Tilsæt peberfrugt, krydderier og tomat.', 'Kog i 20 min., og kom bønnerne i.', 'Servér med salat i stedet for ris.']},
{id:'n24-let-aeg-groent',kat:'Slankemad',navn:'Æg og grøntsager på panden',foto:'fotos/retter/shakshuka.jpg',tid:20,portioner:4,tags:['let', 'vegetar', 'billig'],
 ing:['4 æg', '2 peberfrugter', '1 løg', '1 dåse hakkede tomater', '1 tsk spidskommen', '1 tsk olie', 'salt'],
 trin:['Steg løg og peberfrugt i olien.', 'Tilsæt tomat og spidskommen, og kog 8 min.', 'Lav 4 huller, og slå et æg i hvert.', 'Læg låg på, og kog i 6–8 min.']},
{id:'n24-let-kartoffel-fisk',kat:'Slankemad',navn:'Kogt fisk med kartofler og gulerødder',foto:'fotos/retter/v9/d-torsksennep.jpg',tid:30,portioner:4,tags:['let'],
 ing:['400 g sej eller torsk', '600 g kartofler', '4 gulerødder', '1 citron', '1 bundt persille', 'salt'],
 trin:['Kog kartofler og gulerødder i 15 min.', 'Læg fisken i en gryde med lidt saltet vand, og lad den trække 8 min.', 'Drys hakket persille over.', 'Servér med citron.']},
{id:'n24-let-pastasalat-groent',kat:'Slankemad',navn:'Grov pastasalat med grønt',foto:'fotos/retter/pasta/fetapastasalat.jpg',tid:20,portioner:4,tags:['let', 'vegetar'],
 ing:['150 g fuldkornspasta', '1 agurk', '200 g cherrytomater', '1 peberfrugt', '50 g feta', '1 citron', '1 tsk olie', 'salt'],
 trin:['Kog pastaen, og skyl den kold.', 'Skær grøntsagerne i tern.', 'Bland det hele med citron, olie og salt.', 'Smuldr feta over.']},
{id:'n24-let-wraps-salat',kat:'Slankemad',navn:'Salatwraps med kylling',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['300 g kyllingebryst', '8 store salatblade', '1 gulerod', '½ agurk', '1 dl yoghurt naturel', '1 tsk karry', 'salt'],
 trin:['Steg kyllingen, og skær den i strimler.', 'Riv guleroden, og skær agurken i stave.', 'Rør yoghurt med karry og salt.', 'Fyld salatbladene, og rul dem sammen.']},
{id:'n24-let-gulerodssuppe',kat:'Slankemad',navn:'Gulerodssuppe uden fløde',foto:'fotos/retter/v4/s-gulerodssuppe.jpg',tid:30,portioner:4,tags:['let', 'vegetar', 'billig'],
 ing:['1 kg gulerødder', '1 løg', '1 stk ingefær', '1,2 l grøntsagsbouillon', 'salt', 'peber'],
 trin:['Skær gulerødder og løg i stykker.', 'Kog dem med revet ingefær i bouillonen i 20 min.', 'Blend suppen.', 'Smag til med salt og peber.']},
{id:'n24-billig-kartoffelboeffer',kat:'Billigt & sundt',navn:'Kartoffelbøffer med salat',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['800 g kogte kartofler', '2 æg', '3 spsk mel', '1 løg', '1 spsk olie', '1 salathoved', 'salt', 'peber'],
 trin:['Riv kartofler og løg groft.', 'Rør æg, mel, salt og peber i.', 'Steg små bøffer i olien 4 min. på hver side.', 'Servér med salat.']},
{id:'n24-billig-pasta-kaal',kat:'Billigt & sundt',navn:'Pasta med kål og hvidløg',foto:'',tid:20,portioner:4,tags:['vegetar', 'billig'],
 ing:['300 g pasta', '½ spidskål', '3 fed hvidløg', '2 spsk olie', '1 tsk chiliflager', 'salt'],
 trin:['Kog pastaen.', 'Steg snittet kål og hvidløg i olien i 5 min.', 'Vend pastaen i med chili og salt.']},
{id:'n24-billig-risgroed-aeble',kat:'Billigt & sundt',navn:'Havregrød med revet æble',foto:'fotos/retter/havregrod.jpg',tid:10,portioner:4,tags:['vegetar', 'billig', 'hurtig'],
 ing:['2 dl havregryn', '5 dl vand', '1 æble', '1 tsk kanel', '1 knivspids salt', 'mælk'],
 trin:['Kog havregryn i vand med salt i 3–4 min.', 'Riv æblet i.', 'Drys kanel over, og servér med lidt mælk.']},
{id:'n24-billig-linser-ris',kat:'Billigt & sundt',navn:'Linser og ris med stegte løg',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['150 g grønne linser', '150 g ris', '3 løg', '1 tsk spidskommen', '2 spsk olie', 'salt'],
 trin:['Kog linserne i 20 min., og risene efter pakken.', 'Steg løgene i skiver brune i olien.', 'Bland linser og ris med spidskommen og salt.', 'Kom løgene ovenpå.']},
{id:'n24-billig-kyllinglaar-ris',kat:'Billigt & sundt',navn:'Kyllingelår med ris og gulerødder',foto:'',tid:50,portioner:4,tags:['billig'],
 ing:['6 kyllingeunderlår', '200 g ris', '4 gulerødder', '1 tsk paprika', '1 spsk olie', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Krydr lårene med paprika, olie og salt, og bag dem i 40 min.', 'Bag gulerødder i stave i samme fad de sidste 25 min.', 'Kog risene, og servér.']},
{id:'n24-billig-pandekager-groed',kat:'Billigt & sundt',navn:'Grøntsagsfrikadeller af gulerod og havregryn',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['4 gulerødder', '1 løg', '2 æg', '1 dl havregryn', '2 spsk mel', '1 spsk olie', 'salt', 'peber'],
 trin:['Riv gulerødder og løg.', 'Rør æg, havregryn, mel, salt og peber i.', 'Steg små frikadeller i olien 4 min. på hver side.', 'Servér med kartofler eller salat.']},
{id:'n24-billig-ovn-kartofler-bonner',kat:'Billigt & sundt',navn:'Bagekartofler med bønner i tomat',foto:'fotos/retter/ny/bagtekartofler.jpg',tid:60,portioner:4,tags:['vegetar', 'billig'],
 ing:['4 store bagekartofler', '1 dåse bønner i tomat', '50 g revet ost', 'salt'],
 trin:['Bag kartoflerne ved 200 grader i 50–60 min.', 'Varm bønnerne.', 'Flæk kartoflerne, og fyld dem med bønner.', 'Drys ost over.']}
]);
// ===== 22 nye opskrifter med egne fotos (madfotos 441–480, ejeren 4.12.2026) =====
STD_OPSKRIFTER.push(...[
{id:'m441-schnitzelsandwich',kat:'Mexicansk & street food',navn:'Schnitzelsandwich med remoulade og spidskål',foto:'fotos/retter/v441/schnitzelsandwich.jpg',tid:30,portioner:4,tags:[],
 ing:['4 tynde svineschnitzler','1 æg','50 g rasp','2 spsk mel','4 store boller','4 spsk remoulade','¼ spidskål','2 tomater','2 spsk smør','salt','peber'],
 trin:['Bank schnitzlerne tynde, og krydr med salt og peber.','Vend dem i mel, sammenpisket æg og til sidst rasp.','Steg dem i smør 2–3 min. på hver side, til de er gyldne.','Snit spidskålen fint, og skær tomaterne i skiver.','Rist bollerne let, smør remoulade på, og fyld med kål, tomat og schnitzel.']},
{id:'m441-lammekoelle-abrikos',kat:'Kød & fars',navn:'Lammekølle med abrikossovs og couscous',foto:'fotos/retter/v441/lammekoelle-abrikossovs.jpg',tid:150,portioner:6,tags:[],
 ing:['1,5 kg lammekølle med ben','4 fed hvidløg','2 spsk olie','1 tsk spidskommen','2 dl hønsebouillon','150 g tørrede abrikoser','2 spsk honning','1 citron','300 g couscous','1 håndfuld frisk mynte','salt','peber'],
 trin:['Tænd ovnen på 180 °C. Prik kølle med en kniv, og stik hvidløg i hullerne.','Gnid køllen med olie, spidskommen, salt og peber.','Steg den i ovnen ca. 1 t. 45 min. (58–60 °C i midten for rosa).','Kog abrikoser, bouillon, honning og saft af ½ citron i 10 min., og blend let til en sovs.','Lad køllen hvile 15 min. Hæld kogende vand over couscous, og lad den trække 5 min.','Skær køllen i skiver, og server med couscous, sovs og mynte.']},
{id:'m441-laksecroissant',kat:'Æg & hurtigt',navn:'Croissant med røget laks og røræg',foto:'fotos/retter/v441/laksecroissant-roeraeg.jpg',tid:15,portioner:2,tags:['hurtig'],
 ing:['2 croissanter','4 æg','2 spsk mælk','1 spsk smør','100 g røget laks','1 spsk purløg','½ citron','salt','peber'],
 trin:['Lun croissanterne i ovnen ved 180 °C i 4 min.','Pisk æg, mælk, salt og peber sammen.','Smelt smørret ved lav varme, og rør æggene langsomt, til de er cremede.','Drys purløg over, og server med laks, croissant og en citronbåd.']},
{id:'m441-ovnbagt-havregroed',kat:'Ris, korn & grød',navn:'Ovnbagt havregrød med bær',foto:'fotos/retter/v441/ovnbagt-havregroed-baer.jpg',tid:40,portioner:4,tags:['vegetar','billig'],
 ing:['200 g havregryn','1 tsk bagepulver','1 tsk kanel','2 spsk honning','5 dl mælk','1 æg','1 banan','250 g bær (friske eller frosne)','græsk yoghurt til servering'],
 trin:['Tænd ovnen på 190 °C.','Bland havregryn, bagepulver og kanel i et ovnfast fad.','Pisk mælk, æg, honning og most banan sammen, og hæld over.','Fordel bærrene ovenpå.','Bag 30–35 min., til grøden er sat. Server lun med yoghurt og friske bær.']},
{id:'m441-svampetacos',kat:'Mexicansk & street food',navn:'Svampetacos med majs og limecreme',foto:'fotos/retter/v441/svampetacos.jpg',tid:25,portioner:4,tags:['vegetar','hurtig'],
 ing:['500 g champignon eller blandede svampe','1 rødløg','2 fed hvidløg','1 tsk røget paprika','1 tsk spidskommen','8 små tortillas','1 dåse majs','¼ rødkål','1 dl creme fraiche','1 lime','frisk koriander','2 spsk olie','salt'],
 trin:['Skær svampene i skiver, og hak løg og hvidløg.','Steg svampene ved høj varme i olie, til de er gyldne. Tilsæt løg, hvidløg og krydderier, og steg 2 min. mere.','Steg majsene kort på en tør pande.','Rør creme fraiche med limesaft og lidt salt.','Lun tortillas, og fyld med svampe, majs, rødkål, limecreme og koriander.']},
{id:'m441-socca',kat:'Grønt & vegetar',navn:'Socca – kikærtepandekage med oliven og løg',foto:'fotos/retter/v441/socca-oliven.jpg',tid:35,portioner:4,tags:['vegetar','billig'],
 ing:['150 g kikærtemel','3 dl vand','4 spsk olivenolie','1 tsk salt','2 løg','1 håndfuld sorte oliven','frisk timian','peber'],
 trin:['Pisk kikærtemel, vand, 2 spsk olie og salt sammen, og lad dejen hvile 20 min.','Steg løgene i skiver langsomt i 1 spsk olie, til de er bløde og søde.','Tænd ovnen på 250 °C med en ovnfast pande inde.','Kom 1 spsk olie i den varme pande, hæld dejen i, og bag 8–10 min.','Fordel løg og oliven over, drys med timian og peber, og skær i stykker.']},
{id:'m441-fyldt-aubergine',kat:'Grønt & vegetar',navn:'Fyldte auberginer med linser og feta',foto:'fotos/retter/v441/fyldt-aubergine-linser.jpg',tid:50,portioner:4,tags:['vegetar'],
 ing:['2 auberginer','150 g grønne linser','1 løg','2 fed hvidløg','1 dåse hakkede tomater','1 tsk spidskommen','100 g feta','frisk persille','2 spsk olivenolie','salt','peber'],
 trin:['Tænd ovnen på 200 °C. Halvér auberginerne, rids kødet, og pensl med olie. Bag dem 25 min.','Kog linserne 20 min., og hæld vandet fra.','Svits løg og hvidløg, tilsæt spidskommen, tomater og linser, og lad det simre 10 min.','Skrab lidt af auberginekødet ud, og rør det i linserne. Smag til med salt og peber.','Fyld auberginerne, smuldr feta over, og bag 10 min. mere. Drys med persille.']},
{id:'m441-rejesandwich',kat:'USA',navn:'Po’ boy – sandwich med sprøde rejer',foto:'fotos/retter/v441/rejesandwich-po-boy.jpg',tid:30,portioner:4,tags:[],
 ing:['400 g rå rejer uden skal','1 dl kærnemælk','100 g mel','1 tsk paprika','½ tsk cayennepeber','olie til stegning','4 flutes eller baguettestykker','1 dl mayonnaise','1 spsk sennep','1 spsk kapers','2 tomater','¼ icebergsalat','salt'],
 trin:['Vend rejerne i kærnemælk.','Bland mel, paprika, cayenne og salt, og vend rejerne i blandingen.','Steg rejerne i 2 cm varm olie 2–3 min., til de er sprøde. Lad dem dryppe af.','Rør mayonnaise, sennep og hakkede kapers sammen.','Flæk brødet, smør med sovsen, og fyld med salat, tomat og rejer.']},
{id:'m441-havbars-urteskorpe',kat:'Fisk',navn:'Havbars med urteskorpe og squash',foto:'fotos/retter/v441/havbars-urteskorpe.jpg',tid:30,portioner:4,tags:['let'],
 ing:['4 havbarsfileter med skind','40 g rasp','1 bundt persille','1 fed hvidløg','1 citron','3 spsk olivenolie','2 squash','salt','peber'],
 trin:['Tænd ovnen på 200 °C.','Hak persille og hvidløg fint, og bland med rasp, revet citronskal, 2 spsk olie, salt og peber.','Læg fileterne med skindet nedad på en bageplade, og tryk urteblandingen fast ovenpå.','Skær squash i skiver, vend dem i resten af olien, og læg dem ved siden af.','Bag 12–15 min. Server med citronbåde.']},
{id:'m441-kirsebaerclafoutis',kat:'Kage & dessert',navn:'Kirsebærclafoutis med mandler',foto:'fotos/retter/v441/kirsebaerclafoutis.jpg',tid:50,portioner:6,tags:['dessert','vegetar'],
 ing:['400 g kirsebær uden sten (friske eller frosne)','3 æg','75 g sukker','75 g mel','3 dl mælk','1 tsk vaniljesukker','15 g smør','2 spsk mandelflager','flormelis'],
 trin:['Tænd ovnen på 180 °C, og smør et ovnfast fad.','Pisk æg og sukker luftigt. Pisk mel, mælk og vaniljesukker i til en jævn dej.','Fordel kirsebærrene i fadet, og hæld dejen over.','Drys mandelflager over, og bag 35–40 min., til den er gylden og sat.','Server lun med flormelis.']},
{id:'m441-rugbroedslagkage',kat:'Kage & dessert',navn:'Rugbrødslagkage med solbær og flødeskum',foto:'fotos/retter/v441/rugbroedslagkage.jpg',tid:60,portioner:8,tags:['dessert','dansk'],
 ing:['200 g rugbrødskrummer','75 g sukker','50 g smør','50 g mørk chokolade','5 dl piskefløde','2 spsk flormelis','300 g solbærsyltetøj','friske solbær til pynt'],
 trin:['Rist rugbrødskrummer med sukker og smør på en pande, til de er sprøde. Lad dem køle af.','Pisk fløden med flormelis til flødeskum.','Læg et lag krummer i bunden af en firkantet form, så syltetøj, så flødeskum. Gentag 2–3 gange.','Slut med flødeskum, revet chokolade og friske solbær.','Stil kagen på køl i mindst 1 time, før du skærer den ud.']},
{id:'m441-svinekaeber',kat:'Kød & fars',navn:'Braiserede svinekæber med selleripuré',foto:'fotos/retter/v441/svinekaeber-selleripure.jpg',tid:180,portioner:4,tags:[],
 ing:['800 g svinekæber','2 gulerødder','1 løg','2 fed hvidløg','2 spsk tomatpuré','3 dl rødvin eller mørk bouillon','4 dl bouillon','2 laurbærblade','1 knoldselleri','1 dl fløde','30 g smør','salt','peber'],
 trin:['Brun kæberne i en gryde, og tag dem op.','Svits gulerod, løg og hvidløg, og rør tomatpuré i.','Kom kæberne tilbage med vin, bouillon og laurbær. Lad det simre under låg i 2½ time, til kødet er mørt.','Kog sellerien i stykker 20 min. Blend med fløde og smør til en glat puré, og smag til.','Tag kæberne op, og kog skyen ind til en blank sovs. Server kæberne på puréen med sovs.']},
{id:'m441-vagtel-druer',kat:'Kød & fars',navn:'Stegte vagtler med druer og vildris',foto:'fotos/retter/v441/vagtel-druer.jpg',tid:45,portioner:4,tags:[],
 ing:['4 vagtler','300 g blå og grønne druer','4 skiver bacon','2 spsk smør','1 dl hvidvin eller bouillon','frisk timian','200 g vildris','salt','peber'],
 trin:['Kog vildrisen efter anvisningen på posen.','Tænd ovnen på 200 °C. Krydr vagtlerne, og bind en skive bacon om hver.','Brun vagtlerne i smør på en ovnfast pande.','Kom druer, timian og vin i, og steg i ovnen 15–18 min.','Server vagtlerne på vildrisen med druer og skyen.']},
{id:'m441-cilbir',kat:'Æg & hurtigt',navn:'Tyrkiske æg (çılbır) med hvidløgsyoghurt',foto:'fotos/retter/v441/tyrkiske-aeg-cilbir.jpg',tid:15,portioner:2,tags:['vegetar','hurtig'],
 ing:['4 æg','3 dl græsk yoghurt','1 fed hvidløg','30 g smør','1 tsk paprika eller chiliflager','frisk dild','1 spsk eddike','salt','brød til servering'],
 trin:['Rør yoghurt med revet hvidløg og lidt salt, og fordel på to tallerkener.','Bring en gryde vand med eddike i let kog. Pochér æggene 3 min., og læg dem på yoghurten.','Smelt smørret, og rør paprika i.','Hæld det røde smør over æggene, og drys med dild. Server med lunt brød.']},
{id:'m441-spinatvafler',kat:'Grønt & vegetar',navn:'Spinatvafler med hytteost',foto:'fotos/retter/v441/spinatvafler.jpg',tid:30,portioner:4,tags:['vegetar'],
 ing:['150 g frisk spinat','3 æg','2,5 dl mælk','200 g mel','2 tsk bagepulver','50 g smeltet smør','50 g revet parmesan','250 g hytteost','purløg','salt','peber'],
 trin:['Blend spinat, æg og mælk til en grøn væske.','Rør mel, bagepulver, salt, peber, parmesan og smeltet smør i.','Bag vaflerne i et varmt vaffeljern, til de er sprøde.','Server med hytteost og hakket purløg.']},
{id:'m441-bagte-aeg-boenner',kat:'Æg & hurtigt',navn:'Bagte æg i tomat med hvide bønner',foto:'fotos/retter/v441/bagte-aeg-hvide-boenner.jpg',tid:30,portioner:4,tags:['vegetar','billig'],
 ing:['1 løg','2 fed hvidløg','1 rød peberfrugt','2 dåser hakkede tomater','1 dåse hvide bønner','1 tsk røget paprika','4 æg','frisk persille','2 spsk olivenolie','salt','peber','brød til servering'],
 trin:['Svits løg, hvidløg og peberfrugt i olie i en ovnfast pande.','Tilsæt tomater, bønner og paprika, og lad det simre 10 min. Smag til.','Lav 4 huller i sovsen, og slå et æg ud i hvert.','Læg låg på, og lad æggene stivne 6–8 min. (eller bag i ovnen ved 200 °C).','Drys med persille, og server med brød.']},
{id:'m441-kartoffel-svampegratin',kat:'Grønt & vegetar',navn:'Kartoffel-svampegratin',foto:'fotos/retter/v441/kartoffel-svampegratin.jpg',tid:75,portioner:4,tags:['vegetar'],
 ing:['1 kg kartofler','300 g champignon','2 fed hvidløg','4 dl fløde','1 dl mælk','100 g revet ost','frisk timian','1 spsk smør','salt','peber'],
 trin:['Tænd ovnen på 200 °C, og smør et ovnfast fad.','Skær kartoflerne i tynde skiver og svampene i skiver.','Varm fløde, mælk og revet hvidløg, og smag til med salt, peber og timian.','Læg kartofler og svampe lagvis i fadet, og hæld flødeblandingen over.','Drys ost over, og bag 50–60 min., til kartoflerne er møre og toppen gylden.']},
{id:'m441-nudelsalat-edamame',kat:'Japan',navn:'Nudelsalat med edamame og sesamdressing',foto:'fotos/retter/v441/nudelsalat-edamame.jpg',tid:20,portioner:4,tags:['vegetar','hurtig'],
 ing:['250 g soba- eller ægnudler','200 g edamamebønner','2 gulerødder','¼ rødkål','3 forårsløg','3 spsk sojasauce','1 spsk sesamolie','1 spsk riseddike','1 spsk honning','1 tsk revet ingefær','2 spsk sesamfrø'],
 trin:['Kog nudler og edamame efter anvisningen, og skyl dem i koldt vand.','Riv gulerødderne, snit rødkålen fint, og skær forårsløgene.','Rør soja, sesamolie, eddike, honning og ingefær sammen.','Vend nudler, grøntsager og dressing sammen.','Drys med ristede sesamfrø.']},
{id:'m441-majs-boennesalat',kat:'Grønt & vegetar',navn:'Mexicansk salat med majs og sorte bønner',foto:'fotos/retter/v441/majs-boennesalat.jpg',tid:15,portioner:4,tags:['vegetar','hurtig','billig'],
 ing:['1 dåse sorte bønner','1 dåse majs','250 g cherrytomater','1 rød peberfrugt','1 rødløg','1 håndfuld koriander','2 limefrugter','3 spsk olivenolie','1 tsk spidskommen','salt','peber'],
 trin:['Skyl bønner og majs, og lad dem dryppe af.','Skær tomater, peberfrugt og rødløg i små stykker.','Rør limesaft, olie, spidskommen, salt og peber sammen.','Vend det hele sammen med hakket koriander.','Lad salaten trække 10 min. før servering.']},
{id:'m441-blaeksprutte-kartoffelsalat',kat:'Fisk',navn:'Grillet blæksprutte med lun kartoffelsalat',foto:'fotos/retter/v441/blaeksprutte-kartoffelsalat.jpg',tid:40,portioner:4,tags:[],
 ing:['600 g blæksprutte (tiarmet, renset)','600 g små kartofler','1 rødløg','2 spsk kapers','1 bundt dild','1 citron','4 spsk olivenolie','1 fed hvidløg','aioli til servering','salt','peber'],
 trin:['Kog kartoflerne møre, og skær dem i halve.','Vend de lune kartofler med snittet rødløg, kapers, dild, saft af ½ citron, 2 spsk olie, salt og peber.','Skær blæksprutten i stykker, og vend den i olie, revet hvidløg, salt og peber.','Grill eller steg blæksprutten ved høj varme 1–2 min. på hver side.','Server med kartoffelsalaten, aioli og citronbåde.']},
{id:'m441-ciderdampede-muslinger',kat:'Fisk',navn:'Muslinger dampet i cider med porrer',foto:'fotos/retter/v441/ciderdampede-muslinger.jpg',tid:25,portioner:4,tags:['let'],
 ing:['2 kg blåmuslinger','2 porrer','2 fed hvidløg','30 g smør','3 dl æblecider','1 dl fløde','frisk persille','brød til servering'],
 trin:['Skyl muslingerne, og smid dem ud, der er åbne og ikke lukker, når du banker på dem.','Snit porrer og hvidløg, og svits dem i smør i en stor gryde.','Hæld cider i, og bring det i kog. Kom muslingerne i, og læg låg på.','Damp 5–6 min., og ryst gryden et par gange. Smid de muslinger ud, der ikke er åbnet.','Rør fløde i, drys med persille, og server med brød.']},
{id:'m441-schwarzwaelderkage',kat:'Kage & dessert',navn:'Schwarzwälderkage med kirsebær',foto:'fotos/retter/v441/schwarzwaelderkage.jpg',tid:90,portioner:10,tags:['dessert','vegetar'],
 ing:['4 æg','150 g sukker','100 g mel','30 g kakao','1 tsk bagepulver','1 glas kirsebær i sirup (ca. 700 g)','2 spsk majsstivelse','6 dl piskefløde','3 spsk flormelis','100 g mørk chokolade','friske kirsebær til pynt'],
 trin:['Tænd ovnen på 180 °C. Pisk æg og sukker meget luftigt, og vend mel, kakao og bagepulver i.','Bag bunden i en springform 25–30 min. Lad den køle af, og skær den i 3 lag.','Kog kirsebærsirup med majsstivelse til en tyk sovs, og vend kirsebærrene i. Lad det køle af.','Pisk fløden med flormelis. Læg kagen sammen med kirsebær og flødeskum mellem lagene.','Smør flødeskum udenpå, pynt med revet chokolade og kirsebær, og stil på køl i 2 timer.']}
]);
Object.assign(CA_PRIS,{"n24-let-kyllingsalat": 34.0, "n24-let-torsk-groent": 44.0, "n24-let-groentsagssuppe": 18.0, "n24-let-kaalsuppe": 24.0, "n24-let-omelet": 16.0, "n24-let-kalkun-wok": 40.0, "n24-let-linsegryde": 16.0, "n24-let-kyllingegryde": 36.0, "n24-let-tun-salat": 28.0, "n24-let-laks-asparges": 58.0, "n24-let-kyllingebryst-ovn": 38.0, "n24-let-skyr-baer": 14.0, "n24-let-hytteost-mad": 12.0, "n24-let-blomkaalsmos": 38.0, "n24-let-chili": 36.0, "n24-let-aeg-groent": 16.0, "n24-let-kartoffel-fisk": 36.0, "n24-let-pastasalat-groent": 26.0, "n24-let-wraps-salat": 32.0, "n24-let-gulerodssuppe": 14.0, "n24-billig-kartoffelboeffer": 12.0, "n24-billig-pasta-kaal": 12.0, "n24-billig-risgroed-aeble": 6.0, "n24-billig-linser-ris": 12.0, "n24-billig-kyllinglaar-ris": 26.0, "n24-billig-pandekager-groed": 12.0, "n24-billig-ovn-kartofler-bonner": 16.0});

Object.assign(FOTO_KILDE,{"fotos/retter/v40/laks-ovn.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Oven-baked_teriyaki_salmon_with_vegetables.jpg"], "fotos/retter/v40/fiskegratin.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Vin_des_Allobroges_et_gratin_de_poisson.jpg"], "fotos/retter/v40/rejer-ris.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Butter_Garlic_Shrimp_%28with_rice%29%2C_Haleiwa%2C_Hawaii.jpg"], "fotos/retter/v40/fisk-karry.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Coconut_Fish_curry.jpg"], "fotos/retter/v40/kartoffelsuppe-bacon.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Parmesan_potato_soup_topped_with_bacon.jpg"], "fotos/retter/v40/aertesuppe.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Spring_pea_soup_with_cr%C3%A8me_fra%C3%AEche_and_bread.jpg"], "fotos/retter/v40/svampesuppe.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Cream_Mushroom_soup_2.jpg"], "fotos/retter/v40/broccolisuppe.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Broccoli_cheese_soup_2.jpg"], "fotos/retter/v40/linsefrikadeller.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Vegan_patties_with_potatoes_and_salad.jpg"], "fotos/retter/v40/ovnpoelser.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Saveloy_with_potato_wedges.jpg"], "fotos/retter/v40/kyllingeburger.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Chicken_Burger_with_Brioche_bun.jpg"], "fotos/retter/v40/aeg-curry.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Spicy_Anda_Curry.jpg"], "fotos/retter/v40/french-toast.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:French_toast_001.jpg"], "fotos/retter/v40/pasta-bacon-fløde.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Pasta_with_cream_sauce_bacon_and_mushroom.jpg"], "fotos/retter/v40/chokomousse.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Chocolate_mousse_-_stonesoup.jpg"], "fotos/retter/v40/frugtsalat.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Fruktsallad_%28Fruit_salad%29.jpg"], "fotos/retter/v40/trifli.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Self-made_berry_trifle_in_Kirkkonummi.jpg"], "fotos/retter/v40/tzatziki.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Tzatziki_IMGP1444.jpg"], "fotos/retter/v40/guacamole.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Guacamole_IMGP1271.jpg"], "fotos/retter/v40/honningkager.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Honningkager.jpg"], "fotos/retter/v40/peberkagehus.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Gingerbread_house_with_candy.jpg"], "fotos/retter/v40/kanelstjerner.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Zimtsterne.jpg"], "fotos/retter/v40/waldorfsalat.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Waldorfsalat.jpg"]});
// Version 41: julemad og billige retter
STD_OPSKRIFTER.push(...[
{id:'n24-jm-hamburgerryg',kat:'Julemad',navn:'Hamburgerryg med flødekartofler',foto:'',tid:70,portioner:4,tags:[],
 ing:['1 kg hamburgerryg', '1 kg kartofler', '3 dl madlavningsfløde', '1 fed hvidløg', '1 rødkål på glas', 'salt', 'peber'],
 trin:['Læg ryggen i en gryde med vand, og lad den trække ved svag varme i 50 min.', 'Tænd ovnen på 200 grader. Skær kartoflerne i tynde skiver, og læg dem i et fad med fløde, hvidløg, salt og peber.', 'Bag kartoflerne i 45 min.', 'Skær ryggen i skiver, og servér med flødekartofler og rødkål.']},
{id:'n24-jm-medister',kat:'Julemad',navn:'Medisterpølse med rødkål og kartofler',foto:'fotos/retter/v40/jm-medister.jpg',tid:40,portioner:4,tags:['billig'],
 ing:['600 g medisterpølse', '1 kg kartofler', '1 glas rødkål', '2 dl sky eller bouillon', '1 spsk mel', '1 spsk smør', 'salt'],
 trin:['Kog kartoflerne.', 'Steg medisteren ved middel varme i 20–25 min., og vend den tit.', 'Lav sovs af stegefedt, mel og bouillon.', 'Servér med kartofler og varm rødkål.']},
{id:'n24-jm-leverpostej',kat:'Julemad',navn:'Lun leverpostej med bacon og champignon',foto:'fotos/retter/v40/jm-leverpostej.jpg',tid:35,portioner:4,tags:['billig'],
 ing:['500 g leverpostej i bakke', '150 g bacon', '250 g champignon', '4 skiver rugbrød', 'agurkesalat'],
 trin:['Tænd ovnen på 200 grader, og bag leverpostejen i 25 min.', 'Steg bacon og svampe sprøde.', 'Kom bacon og svampe på postejen.', 'Servér på rugbrød med agurkesalat.']},
{id:'n24-jm-sylte',kat:'Julemad',navn:'Hjemmelavet sylte',foto:'',tid:180,portioner:4,tags:[],
 ing:['1 kg svinekæbe eller nakke', '1 løg', '2 laurbærblade', '10 peberkorn', '1 tsk allehånde', '2 blade husblas', 'salt', 'sennep', 'rødbeder'],
 trin:['Kog kødet med løg, laurbær, peber og salt i 2 timer, til det er mørt.', 'Pil kødet fra, og skær det i små stykker.', 'Smag 3 dl af kogevandet til med allehånde, og rør opblødt husblas i.', 'Kom kød og sky i en form, pres let, og lad den stivne natten over. Servér med sennep og rødbeder.']},
{id:'n24-jm-frikadeller-jul',kat:'Julemad',navn:'Julefrikadeller med rødkål',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g hakket svinekød', '1 løg', '1 æg', '1 dl mælk', '3 spsk mel', '½ tsk allehånde', '1 glas rødkål', '1 kg kartofler', '2 spsk smør', 'salt', 'peber'],
 trin:['Rør farsen med revet løg, æg, mælk, mel, allehånde, salt og peber.', 'Form frikadeller, og steg dem i smør 5 min. på hver side.', 'Kog kartoflerne.', 'Servér med rødkål.']},
{id:'n24-jm-kalkun',kat:'Julemad',navn:'Kalkunbryst med julesovs',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 kg kalkunbryst', '2 spsk smør', '1 tsk timian', '3 dl hønsebouillon', '1 dl fløde', '1 spsk ribsgelé', '2 spsk mel', 'salt', 'peber'],
 trin:['Tænd ovnen på 180 grader.', 'Brun kalkunen i smør på alle sider med timian, salt og peber.', 'Steg den i ovnen i ca. 1 time, til kernetemperaturen er 70 grader.', 'Kog sovs af stegesky, bouillon, fløde, ribsgelé og mel.']},
{id:'n24-jm-rejer-jul',kat:'Julemad',navn:'Rejer på franskbrød til julefrokost',foto:'',tid:10,portioner:4,tags:['hurtig'],
 ing:['300 g rejer', '4 skiver franskbrød', '2 spsk mayonnaise', '1 citron', 'dild', 'smør'],
 trin:['Smør brødet.', 'Kom en klat mayonnaise på.', 'Læg rejerne ovenpå.', 'Pynt med citron og dild.']},
{id:'n24-jm-graesk-ris',kat:'Julemad',navn:'Risengrød til juleaften',foto:'fotos/retter/risengrod.jpg',tid:45,portioner:4,tags:['billig'],
 ing:['200 g grødris', '2 dl vand', '1,25 l mælk', '1 knivspids salt', 'smør', 'kanel', 'sukker'],
 trin:['Kog ris og vand i 2 min.', 'Hæld mælken ved, og kog ved svag varme i 40 min. under omrøring.', 'Smag til med salt.', 'Servér med en smørklat og kanelsukker.']},
{id:'n24-jm-gaas',kat:'Julemad',navn:'Gåsebryst med æbler og svesker',foto:'',tid:60,portioner:4,tags:[],
 ing:['2 gåsebryster', '2 æbler', '100 g svesker', '3 dl bouillon', '1 spsk mel', '1 dl fløde', 'salt', 'peber'],
 trin:['Ridse skindet, og krydr med salt og peber.', 'Steg brysterne med skindsiden nedad i 10 min., og vend dem.', 'Steg i ovnen ved 180 grader i 20 min. med æbler og svesker.', 'Lav sovs af stegefedt, bouillon, mel og fløde.']},
{id:'n24-jm-sild-tomat',kat:'Julemad',navn:'Tomatsild med æg',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['1 glas marinerede sild', '2 spsk tomatpuré', '2 spsk olie', '1 tsk sukker', '1 løg', '2 æg', '4 skiver rugbrød'],
 trin:['Rør tomatpuré, olie og sukker sammen.', 'Vend sild og løg i ringe i.', 'Kog æggene.', 'Servér på rugbrød med æg i både.']},
{id:'n24-jm-boerneris',kat:'Julemad',navn:'Ris à la mande med kirsebær (børnevenlig)',foto:'fotos/retter/v9/d-risalamande.jpg',tid:60,portioner:4,tags:[],
 ing:['150 g grødris', '1 l mælk', '1 tsk vaniljesukker', '3 dl piskefløde', '2 spsk sukker', '1 glas kirsebærsovs'],
 trin:['Kog grød af ris og mælk i 35 min., og lad den køle helt af.', 'Rør vaniljesukker og sukker i.', 'Pisk fløden, og vend den i.', 'Servér med varm kirsebærsovs.']},
{id:'n24-b-pasta-tomat',kat:'Billigt & sundt',navn:'Pasta med tomatsovs',foto:'fotos/retter/pasta/arrabbiata.jpg',tid:20,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['300 g pasta', '1 dåse hakkede tomater', '1 løg', '1 fed hvidløg', '1 tsk oregano', '1 spsk olie', 'salt'],
 trin:['Kog pastaen.', 'Svits løg og hvidløg i olie.', 'Tilsæt tomat og oregano, og kog 10 min.', 'Vend pastaen i sovsen.']},
{id:'n24-b-kartoffelmos-poelse',kat:'Billigt & sundt',navn:'Pølser med kartoffelmos',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['6 pølser', '1 kg kartofler', '2 dl mælk', '30 g smør', 'salt'],
 trin:['Kog kartoflerne møre.', 'Mos dem med mælk, smør og salt.', 'Steg eller kog pølserne.', 'Servér med ketchup eller sennep.']},
{id:'n24-b-havregrynsbolle',kat:'Billigt & sundt',navn:'Havregryns-frikadeller',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['3 dl havregryn', '2 æg', '1 løg', '1 gulerod', '1 dl mælk', '1 spsk olie', 'salt', 'peber'],
 trin:['Rør havregryn med mælk, og lad dem trække 10 min.', 'Rør æg, revet løg, revet gulerod, salt og peber i.', 'Steg små frikadeller i olie 4 min. på hver side.', 'Servér med kartofler eller salat.']},
{id:'n24-b-linsesuppe-billig',kat:'Billigt & sundt',navn:'Rød linsesuppe med gulerod',foto:'fotos/retter/linsesuppe.jpg',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['200 g røde linser', '3 gulerødder', '1 løg', '1 tsk spidskommen', '1,2 l vand', '2 bouillonterninger', 'salt'],
 trin:['Skær løg og gulerødder i stykker.', 'Kog alt i 20 min.', 'Blend suppen.', 'Smag til med salt.']},
{id:'n24-b-ris-aeg-groent',kat:'Billigt & sundt',navn:'Stegte ris med æg og ærter',foto:'fotos/retter/v4/f-aegris.jpg',tid:20,portioner:4,tags:['billig', 'hurtig'],
 ing:['200 g ris', '3 æg', '200 g frosne ærter', '1 løg', '2 spsk sojasovs', '1 spsk olie'],
 trin:['Kog risene, gerne dagen før.', 'Steg løg og ærter i olie.', 'Rør æggene i.', 'Vend risene og sojasovsen i.']},
{id:'n24-b-kartoffelsuppe',kat:'Billigt & sundt',navn:'Kartoffel- og porresuppe',foto:'fotos/retter/porresuppe.jpg',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 kg kartofler', '2 porrer', '1,2 l vand', '2 bouillonterninger', '1 dl mælk', 'salt', 'peber'],
 trin:['Skær kartofler og porre i stykker.', 'Kog dem i vand med bouillon i 20 min.', 'Blend suppen, og rør mælk i.', 'Smag til.']},
{id:'n24-b-bonner-ris',kat:'Billigt & sundt',navn:'Bønnegryde med ris',foto:'fotos/retter/chili.jpg',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['2 dåser bønner', '1 dåse hakkede tomater', '1 løg', '1 tsk paprika', '1 tsk spidskommen', '200 g ris', 'salt'],
 trin:['Kog risene.', 'Svits løget med krydderierne.', 'Tilsæt bønner og tomat, og kog 15 min.', 'Servér med ris.']},
{id:'n24-b-kaalpande',kat:'Billigt & sundt',navn:'Hvidkålspande med hakket kød',foto:'fotos/retter/v4/w-kaal.jpg',tid:25,portioner:4,tags:['billig'],
 ing:['300 g hakket svinekød', '½ hvidkål', '1 løg', '2 spsk sojasovs', '1 spsk olie', '200 g ris'],
 trin:['Kog risene.', 'Brun kødet med løget.', 'Tilsæt snittet kål, og steg 8 min.', 'Smag til med soja, og servér med ris.']},
{id:'n24-b-aeg-kartofler',kat:'Billigt & sundt',navn:'Æggekage med kartofler',foto:'fotos/retter/v7/k-spansk-kartoffeltortilla.jpg',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['6 æg', '4 kogte kartofler', '1 løg', '1 dl mælk', '1 spsk olie', 'purløg', 'salt'],
 trin:['Steg løg og kartofler i skiver i olie.', 'Pisk æg og mælk med salt.', 'Hæld det over, og steg ved svag varme under låg i 10 min.', 'Drys purløg over.']},
{id:'n24-b-groed-havre',kat:'Billigt & sundt',navn:'Havregrød med æble og kanel',foto:'fotos/retter/havregrod.jpg',tid:10,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['2 dl havregryn', '5 dl vand', '1 æble', '1 tsk kanel', 'mælk', '1 knivspids salt'],
 trin:['Kog havregryn med vand og salt i 3–4 min.', 'Riv æblet i.', 'Drys kanel over.', 'Servér med mælk.']},
{id:'n24-b-kylling-ris-karry',kat:'Billigt & sundt',navn:'Kyllingeunderlår i karry med ris',foto:'fotos/retter/kyllingkarry.jpg',tid:45,portioner:4,tags:['billig'],
 ing:['8 kyllingeunderlår', '1 løg', '2 tsk karry', '1 dåse kokosmælk', '200 g ris', '1 spsk olie', 'salt'],
 trin:['Brun lårene i olie, og tag dem af.', 'Svits løg og karry.', 'Kom lårene tilbage med kokosmælk, og simr under låg i 30 min.', 'Servér med ris.']},
{id:'n24-b-brodsuppe',kat:'Billigt & sundt',navn:'Øllebrød af rugbrødsrester',foto:'fotos/retter/v40/b-brodsuppe.jpg',tid:25,portioner:4,tags:['billig'],
 ing:['300 g rugbrød (gerne rester)', '5 dl vand', '3 dl hvidtøl eller vand', '2 spsk sukker', '1 citron', 'mælk'],
 trin:['Læg brødet i blød i vand natten over eller 1 time.', 'Kog det ud med hvidtøl under omrøring i 10 min.', 'Smag til med sukker og citron.', 'Servér med kold mælk.']},
{id:'n24-b-gule-aerter',kat:'Billigt & sundt',navn:'Gule ærter med flæsk',foto:'',tid:90,portioner:4,tags:['billig'],
 ing:['500 g gule ærter', '400 g saltet flæsk', '2 gulerødder', '1 porre', '1 løg', '1 tsk timian', '2 l vand'],
 trin:['Kog ærterne i vand i 1 time, og skum.', 'Kom flæsk og grøntsager i.', 'Kog 30 min. mere.', 'Servér flæsket for sig med sennep og rugbrød.']},
{id:'n24-b-makaroni-ost',kat:'Billigt & sundt',navn:'Makaroni med ost i ovn',foto:'fotos/retter/v40/b-makaroni-ost.jpg',tid:35,portioner:4,tags:['billig', 'vegetar'],
 ing:['300 g makaroni', '3 dl mælk', '2 spsk smør', '2 spsk mel', '150 g revet ost', 'salt'],
 trin:['Tænd ovnen på 200 grader, og kog makaronien.', 'Lav en sovs af smør, mel og mælk.', 'Rør halvdelen af osten i, og vend makaronien i.', 'Kom i et fad, drys resten af osten på, og bag i 15 min.']},
{id:'n24-b-kartoffelbaade',kat:'Billigt & sundt',navn:'Ovnkartofler med kvark-dip',foto:'',tid:45,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 kg kartofler', '2 spsk olie', '1 tsk paprika', '2 dl kvark eller skyr', '1 fed hvidløg', 'purløg', 'salt'],
 trin:['Tænd ovnen på 220 grader.', 'Skær kartoflerne i både, og vend dem i olie, paprika og salt.', 'Bag i 35 min.', 'Rør kvark med hvidløg, purløg og salt som dip.']},
{id:'n24-b-forloren-hare',kat:'Billigt & sundt',navn:'Forloren hare',foto:'fotos/retter/v40/b-forloren-hare.jpg',tid:75,portioner:4,tags:['billig'],
 ing:['500 g hakket svine- og kalvekød', '1 æg', '1 dl rasp', '1 dl mælk', '1 løg', '100 g bacon', '2 dl fløde', '1 spsk ribsgelé', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Rør farsen med æg, rasp, mælk, revet løg, salt og peber, og form et brød.', 'Læg bacon over, og steg i 50 min.', 'Lav sovs af stegesky, fløde og ribsgelé.']}
]);
Object.assign(CA_PRIS,{"n24-jm-hamburgerryg": 55.0, "n24-jm-medister": 38.0, "n24-jm-leverpostej": 30.0, "n24-jm-sylte": 45.0, "n24-jm-frikadeller-jul": 38.0, "n24-jm-kalkun": 80.0, "n24-jm-rejer-jul": 40.0, "n24-jm-graesk-ris": 14.0, "n24-jm-gaas": 110.0, "n24-jm-sild-tomat": 26.0, "n24-jm-boerneris": 36.0, "n24-b-pasta-tomat": 12.0, "n24-b-kartoffelmos-poelse": 22.0, "n24-b-havregrynsbolle": 10.0, "n24-b-linsesuppe-billig": 12.0, "n24-b-ris-aeg-groent": 14.0, "n24-b-kartoffelsuppe": 14.0, "n24-b-bonner-ris": 14.0, "n24-b-kaalpande": 24.0, "n24-b-aeg-kartofler": 12.0, "n24-b-groed-havre": 6.0, "n24-b-kylling-ris-karry": 26.0, "n24-b-brodsuppe": 8.0, "n24-b-gule-aerter": 30.0, "n24-b-makaroni-ost": 16.0, "n24-b-kartoffelbaade": 12.0, "n24-b-forloren-hare": 36.0});
// Version 44: flere billige retter
STD_OPSKRIFTER.push(...[
{id:'n24-b2-kartoffelfrikadeller',kat:'Billigt & sundt',navn:'Kartoffelfrikadeller med løg',foto:'',tid:35,portioner:4,tags:['billig', 'vegetar'],
 ing:['800 g kogte kartofler', '1 løg', '2 æg', '4 spsk mel', '1 spsk olie', 'salt', 'peber'],
 trin:['Mos kartoflerne groft.', 'Rør revet løg, æg, mel, salt og peber i.', 'Form små frikadeller, og steg dem i olie 4 min. på hver side.', 'Servér med salat eller rødbeder.']},
{id:'n24-b2-pasta-aerter',kat:'Billigt & sundt',navn:'Pasta med ærter og hvidløgssmør',foto:'',tid:20,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['300 g pasta', '300 g frosne ærter', '30 g smør', '2 fed hvidløg', '30 g revet ost', 'salt', 'peber'],
 trin:['Kog pastaen, og kom ærterne i de sidste 2 min.', 'Smelt smørret med hvidløg.', 'Vend pasta og ærter i smørret.', 'Drys ost, salt og peber over.']},
{id:'n24-b2-linser-tomat',kat:'Billigt & sundt',navn:'Linser i tomatsovs med pasta',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['200 g røde linser', '1 dåse hakkede tomater', '1 løg', '1 gulerod', '1 tsk oregano', '300 g pasta', 'salt'],
 trin:['Svits løg og revet gulerod.', 'Tilsæt linser, tomat, oregano og 4 dl vand.', 'Kog i 15 min., til linserne er møre.', 'Servér over pasta.']},
{id:'n24-b2-kyllingesuppe-billig',kat:'Billigt & sundt',navn:'Billig kyllingesuppe af underlår',foto:'',tid:60,portioner:4,tags:['billig'],
 ing:['6 kyllingeunderlår', '3 gulerødder', '1 porre', '2 kartofler', '1,5 l vand', '1 bouillonterning', 'salt', 'peber'],
 trin:['Kog lårene i vand med bouillon i 30 min.', 'Tag lårene op, og pil kødet af.', 'Kog grøntsagerne i suppen i 15 min.', 'Kom kødet tilbage, og smag til.']},
{id:'n24-b2-risotto-billig',kat:'Billigt & sundt',navn:'Billig risotto med gulerod og ost',foto:'',tid:35,portioner:4,tags:['billig', 'vegetar'],
 ing:['250 g grødris eller risottoris', '1 løg', '2 gulerødder', '1 l bouillon', '50 g revet ost', '1 spsk smør', 'salt'],
 trin:['Svits løg og revet gulerod i smør.', 'Tilsæt risene og lidt bouillon ad gangen under omrøring i 20 min.', 'Rør osten i.', 'Smag til med salt.']},
{id:'n24-b2-hakket-kod-ris',kat:'Billigt & sundt',navn:'Hakket kød i karry med ris',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['400 g hakket svinekød', '1 løg', '2 tsk karry', '1 æble', '2 dl mælk', '1 spsk mel', '200 g ris', 'salt'],
 trin:['Kog risene.', 'Brun kødet med løg og karry.', 'Tilsæt revet æble, mel og mælk, og kog 10 min.', 'Servér med ris.']},
{id:'n24-b2-boller-i-karry',kat:'Billigt & sundt',navn:'Kødboller i hvid sovs med kartofler',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['400 g hakket svinekød', '1 æg', '3 spsk rasp', '1 løg', '3 dl mælk', '2 spsk smør', '2 spsk mel', '1 kg kartofler', 'persille', 'salt'],
 trin:['Rør farsen med æg, rasp, revet løg og salt, og form små boller.', 'Kog bollerne i saltet vand i 8 min.', 'Lav sovs af smør, mel og mælk, og kom bollerne i.', 'Servér med kartofler og persille.']},
{id:'n24-b2-kartoffelsalat-poelser',kat:'Billigt & sundt',navn:'Kartoffelsalat med pølser',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['800 g kartofler', '6 pølser', '1 dl creme fraiche', '1 spsk sennep', '1 rødløg', 'purløg', 'salt'],
 trin:['Kog kartoflerne, og lad dem køle lidt.', 'Rør creme fraiche med sennep og salt.', 'Vend kartofler og hakket rødløg i dressingen.', 'Servér med varme pølser.']},
{id:'n24-b2-hvidkaalssuppe',kat:'Billigt & sundt',navn:'Hvidkålssuppe med pølse',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['½ hvidkål', '2 gulerødder', '1 løg', '3 pølser', '1,2 l vand', '2 bouillonterninger', '1 tsk paprika', 'salt'],
 trin:['Skær kål, gulerødder og løg i stykker.', 'Kog dem i vand med bouillon og paprika i 20 min.', 'Kom pølser i skiver i.', 'Kog 5 min. mere, og smag til.']},
{id:'n24-b2-pita-boenner',kat:'Billigt & sundt',navn:'Pita med bønnefyld',foto:'',tid:20,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['4 pitabrød', '1 dåse kidneybønner', '1 tsk spidskommen', '1 agurk', '2 tomater', '2 dl yoghurt', 'salt'],
 trin:['Mos bønnerne groft med spidskommen og salt, og varm dem.', 'Varm pitabrødene.', 'Skær agurk og tomat.', 'Fyld brødene med bønner, grønt og yoghurt.']},
{id:'n24-b2-aeg-i-ovn',kat:'Billigt & sundt',navn:'Æg bagt i tomatsovs',foto:'fotos/retter/v40/b2-aeg-i-ovn.jpg',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['6 æg', '1 dåse hakkede tomater', '1 løg', '1 tsk paprika', '4 skiver brød', '1 spsk olie', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Kog tomat, løg og paprika i 5 min., og hæld i et fad.', 'Slå æggene ud i sovsen.', 'Bag i 12 min., og servér med brød.']},
{id:'n24-b2-gulerodsboffer',kat:'Billigt & sundt',navn:'Gulerodsbøffer med kartofler',foto:'',tid:35,portioner:4,tags:['billig', 'vegetar'],
 ing:['4 gulerødder', '2 æg', '1 dl havregryn', '1 løg', '2 spsk mel', '1 spsk olie', '800 g kartofler', 'salt'],
 trin:['Kog kartoflerne.', 'Riv gulerødder og løg, og rør med æg, havregryn, mel og salt.', 'Steg bøffer i olie 4 min. på hver side.', 'Servér med kartofler.']},
{id:'n24-b2-brød-ost-ovn',kat:'Billigt & sundt',navn:'Ostesandwich i ovn med tomatsuppe',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['8 skiver brød', '150 g ost', '1 dåse hakkede tomater', '3 dl vand', '1 bouillonterning', '1 tsk basilikum', 'salt'],
 trin:['Tænd ovnen på 220 grader.', 'Læg ost mellem brødskiverne, og bag i 10 min.', 'Kog tomat, vand, bouillon og basilikum i 10 min., og blend.', 'Servér sandwich og suppe sammen.']},
{id:'n24-b2-sej-kartofler',kat:'Billigt & sundt',navn:'Stegt sej med kartofler og gulerødder',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['500 g sejfilet', '800 g kartofler', '4 gulerødder', '3 spsk rasp', '1 æg', '2 spsk smør', 'citron', 'salt'],
 trin:['Kog kartofler og gulerødder.', 'Vend fisken i æg og rasp med salt.', 'Steg den i smør 3 min. på hver side.', 'Servér med citron.']},
{id:'n24-b2-tortilla-billig',kat:'Billigt & sundt',navn:'Tortillas med ris og bønner',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['8 tortillas', '150 g ris', '1 dåse sorte bønner', '1 dåse majs', '1 tsk spidskommen', '100 g revet ost', '1 dl salsa'],
 trin:['Kog risene.', 'Varm bønner og majs med spidskommen.', 'Fyld tortillas med ris, bønner, ost og salsa.', 'Rul dem sammen, og varm dem på panden.']},
{id:'n24-b2-kaalruller',kat:'Billigt & sundt',navn:'Nemme kålruller i fad',foto:'fotos/retter/v40/b2-kaalruller.jpg',tid:70,portioner:4,tags:['billig'],
 ing:['1 spidskål', '400 g hakket svinekød', '100 g ris', '1 løg', '1 dåse hakkede tomater', '1 dl fløde', 'salt', 'peber'],
 trin:['Kog risene halvt møre, og bland med kød, løg, salt og peber.', 'Skold kålbladene 2 min.', 'Rul fars ind i bladene, og læg dem i et fad.', 'Hæld tomat og fløde over, og bag ved 200 grader i 40 min.']},
{id:'n24-b2-havregrynskugler',kat:'Billigt & sundt',navn:'Havregrynskugler uden bagning',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:15,portioner:4,tags:['billig'],
 ing:['200 g havregryn', '100 g smør', '75 g sukker', '3 spsk kakao', '2 spsk mælk', 'kokosmel'],
 trin:['Rør smør og sukker sammen.', 'Rør kakao, havregryn og mælk i.', 'Form små kugler.', 'Rul dem i kokos.']},
{id:'n24-b2-grødboller',kat:'Billigt & sundt',navn:'Grødboller til morgenmad',foto:'',tid:100,portioner:4,tags:['billig', 'vegetar'],
 ing:['2 dl havregryn', '4 dl vand', '25 g gær', '1 tsk salt', '500 g hvedemel'],
 trin:['Kog en tyk grød af havregryn og vand, og lad den køle til lunken.', 'Rør gær, salt og mel i, og ælt dejen.', 'Lad den hæve 1 time, og form 16 boller.', 'Bag ved 220 grader i 15 min.']},
{id:'n24-b2-suppe-rester',kat:'Billigt & sundt',navn:'Restesuppe med grøntsager',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['500 g grøntsagsrester (fx gulerod, kål, kartoffel, løg)', '1 dåse hakkede tomater', '1,2 l vand', '2 bouillonterninger', 'salt', 'peber'],
 trin:['Skær alle rester i små stykker.', 'Kog dem i vand med tomat og bouillon i 20 min.', 'Blend eller lad suppen være grov.', 'Smag til.']},
{id:'n24-b2-banan-pandekager',kat:'Billigt & sundt',navn:'Bananpandekager',foto:'fotos/retter/v40/b2-banan-pandekager.jpg',tid:15,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['2 modne bananer', '2 æg', '1 dl havregryn', '1 knivspids kanel', 'smør til panden'],
 trin:['Mos bananerne.', 'Rør æg, havregryn og kanel i.', 'Steg små pandekager i smør 2 min. på hver side.', 'Servér med bær eller yoghurt.']},
{id:'n24-b2-boller-selleri',kat:'Danske klassikere',navn:'Boller i selleri',foto:'',tid:60,portioner:4,tags:['billig'],
 ing:['500 g hakket svinekød', '1 æg', '3 spsk mel', '1 knoldselleri', '1 løg', '2 spsk smør', '2 spsk mel', '1 dl fløde', '1 kg kartofler', 'salt'],
 trin:['Rør farsen med æg, mel og salt, og kog små boller i saltet vand.', 'Kog selleri i tern i samme vand i 10 min.', 'Lav sovs af smør, mel, kogevand og fløde.', 'Kom boller og selleri i sovsen, og servér med kartofler.']},
{id:'n24-b2-biksemad-rester',kat:'Danske klassikere',navn:'Biksemad af rester',foto:'fotos/retter/biksemad.jpg',tid:25,portioner:4,tags:['billig'],
 ing:['600 g kogte kartofler', '300 g kødrester eller pølser', '2 løg', '2 spsk smør', '4 æg', 'rødbeder', 'salt', 'peber'],
 trin:['Skær kartofler, kød og løg i tern.', 'Steg løg og kartofler i smør, til de er sprøde.', 'Tilsæt kødet, og varm igennem.', 'Servér med spejlæg og rødbeder.']},
{id:'n24-b2-stuvet-kaal',kat:'Danske klassikere',navn:'Hakkebøf med stuvet hvidkål',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['400 g hakket oksekød', '½ hvidkål', '3 dl mælk', '2 spsk smør', '2 spsk mel', '800 g kartofler', 'muskatnød', 'salt'],
 trin:['Kog kartoflerne og kålen i stykker.', 'Lav en hvid sovs af smør, mel og mælk, og vend kålen i med muskat og salt.', 'Form og steg 4 bøffer.', 'Servér med kartofler.']},
{id:'n24-b2-fiskefrikadeller-billig',kat:'Fisk',navn:'Billige fiskefrikadeller af sej',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['400 g sejfilet', '1 løg', '1 æg', '3 spsk mel', '1 dl mælk', '2 spsk smør', '800 g kartofler', 'salt', 'peber'],
 trin:['Hak fisken fint i en blender med løg.', 'Rør æg, mel, mælk, salt og peber i.', 'Steg frikadeller i smør 4 min. på hver side.', 'Servér med kartofler og remoulade.']},
{id:'n24-b2-tun-ris',kat:'Fisk',navn:'Tun og ris med majs',foto:'',tid:20,portioner:4,tags:['billig', 'hurtig'],
 ing:['200 g ris', '1 dåse tun', '1 dåse majs', '2 spsk mayonnaise', '1 spsk sojasovs', '2 forårsløg'],
 trin:['Kog risene.', 'Bland tun, majs og mayonnaise.', 'Fordel risene i skåle, og kom tunblandingen over.', 'Drys forårsløg over, og dryp med soja.']},
{id:'n24-b2-kyllinge-pasta',kat:'Pasta & nudler',navn:'Pasta med kylling og broccoli',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['300 g pasta', '300 g kyllingebryst', '1 broccoli', '2 dl madlavningsfløde', '1 fed hvidløg', '30 g revet ost', 'salt'],
 trin:['Kog pastaen, og kom broccoli i de sidste 3 min.', 'Steg kyllingen i stykker med hvidløg.', 'Hæld fløden ved, og kog op.', 'Vend pasta, broccoli og ost i.']},
{id:'n24-b2-nudelsuppe',kat:'Wok',navn:'Nudelsuppe med æg og grønt',foto:'',tid:15,portioner:4,tags:['billig', 'hurtig'],
 ing:['2 pakker nudler', '1 l vand', '2 bouillonterninger', '2 æg', '1 gulerod', '2 forårsløg', '1 spsk sojasovs'],
 trin:['Kog vand med bouillon.', 'Kom nudler og revet gulerod i, og kog 3 min.', 'Rør æggene ud i suppen.', 'Smag til med soja, og drys forårsløg over.']},
{id:'n24-b2-chili-con-carne-billig',kat:'Mexicansk & street food',navn:'Billig chili con carne',foto:'fotos/retter/v40/b2-chili-con-carne-billig.jpg',tid:45,portioner:4,tags:['billig'],
 ing:['300 g hakket oksekød', '2 dåser kidneybønner', '2 dåser hakkede tomater', '1 løg', '2 tsk chilikrydderi', '1 tsk spidskommen', '200 g ris', 'salt'],
 trin:['Brun kødet med løg og krydderier.', 'Tilsæt tomat og bønner.', 'Simr i 30 min.', 'Servér med ris.']}
]);
Object.assign(CA_PRIS,{"n24-b2-kartoffelfrikadeller": 10.0, "n24-b2-pasta-aerter": 12.0, "n24-b2-linser-tomat": 12.0, "n24-b2-kyllingesuppe-billig": 22.0, "n24-b2-risotto-billig": 14.0, "n24-b2-hakket-kod-ris": 24.0, "n24-b2-boller-i-karry": 26.0, "n24-b2-kartoffelsalat-poelser": 20.0, "n24-b2-hvidkaalssuppe": 16.0, "n24-b2-pita-boenner": 16.0, "n24-b2-aeg-i-ovn": 14.0, "n24-b2-gulerodsboffer": 12.0, "n24-b2-br\u00f8d-ost-ovn": 16.0, "n24-b2-sej-kartofler": 30.0, "n24-b2-tortilla-billig": 18.0, "n24-b2-kaalruller": 26.0, "n24-b2-havregrynskugler": 10.0, "n24-b2-gr\u00f8dboller": 10.0, "n24-b2-suppe-rester": 8.0, "n24-b2-banan-pandekager": 8.0, "n24-b2-boller-selleri": 26.0, "n24-b2-biksemad-rester": 18.0, "n24-b2-stuvet-kaal": 28.0, "n24-b2-fiskefrikadeller-billig": 26.0, "n24-b2-tun-ris": 18.0, "n24-b2-kyllinge-pasta": 28.0, "n24-b2-nudelsuppe": 12.0, "n24-b2-chili-con-carne-billig": 30.0});

Object.assign(FOTO_KILDE,{"fotos/retter/v40/jm-medister.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Medisterp%C3%B8lse_med_tilbeh%C3%B8r.jpg"], "fotos/retter/v40/jm-leverpostej.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Leverpostej_01.jpg"], "fotos/retter/v40/b-brodsuppe.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:%C3%98llebr%C3%B8d.jpg"], "fotos/retter/v40/b-forloren-hare.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:MeatloafWithSauce.jpg"], "fotos/retter/v40/b-makaroni-ost.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Baked_macaroni_and_cheese.jpg"], "fotos/retter/v40/b2-banan-pandekager.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Banana_Pancakes_Pk021.jpg"], "fotos/retter/v40/b2-flæsk-persillesovs.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Stegt_fl%C3%A6sk_med_persillesovs.jpg"], "fotos/retter/v40/b2-aeg-i-ovn.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Shakshuka_by_Calliopejen1.jpg"], "fotos/retter/v40/b2-chili-con-carne-billig.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Chili_con_carne_%283333031937%29.jpg"], "fotos/retter/v40/b2-kaalruller.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Stuffed_Cabbage_with_Meat_and_Rice.jpg"], "fotos/retter/v40/vaniljekranse.jpg": ["Wikimedia Commons", "fri licens – se kilden", "https://commons.wikimedia.org/wiki/File:Vaniljekranse.jpeg"]});
// Version 45
STD_OPSKRIFTER.push(...[
{id:'n24-c-kylling-kartofler-ovn',kat:'Kød & fars',navn:'Kylling og kartofler i ét fad',foto:'',tid:55,portioner:4,tags:['billig'],
 ing:['6 kyllingeunderlår', '1 kg kartofler', '2 løg', '3 gulerødder', '2 spsk olie', '1 tsk paprika', '1 tsk timian', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Skær kartofler, løg og gulerødder i stykker, og læg dem i et fad.', 'Læg lårene ovenpå, og krydr det hele med olie, paprika, timian, salt og peber.', 'Bag i 45 min., til kyllingen er gennemstegt.']},
{id:'n24-c-goulash-billig',kat:'Kød & fars',navn:'Billig gullasch med kartoffelmos',foto:'',tid:90,portioner:4,tags:['billig'],
 ing:['500 g grisekød i tern', '2 løg', '2 spsk paprika', '1 dåse hakkede tomater', '3 dl bouillon', '1 kg kartofler', '2 dl mælk', 'salt'],
 trin:['Brun kødet og løgene.', 'Tilsæt paprika, tomat og bouillon, og simr under låg i 1 time.', 'Kog kartoflerne, og mos dem med mælk og salt.', 'Servér gryden på mosen.']},
{id:'n24-c-frikadeller-billig',kat:'Danske klassikere',navn:'Billige frikadeller med kartofler og sovs',foto:'fotos/retter/v9/std-frikadeller.jpg',tid:45,portioner:4,tags:['billig'],
 ing:['500 g hakket svinekød', '1 løg', '1 æg', '1 dl mælk', '4 spsk havregryn', '1 kg kartofler', '2 spsk smør', '3 dl bouillon', '1 spsk mel', 'salt', 'peber'],
 trin:['Rør farsen med revet løg, æg, mælk, havregryn, salt og peber.', 'Steg frikadeller i smør 5 min. på hver side.', 'Kog kartoflerne.', 'Lav sovs af stegefedt, mel og bouillon.']},
{id:'n24-c-pasta-kodsovs',kat:'Pasta & nudler',navn:'Pasta med kødsovs og gulerod',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['300 g hakket oksekød', '300 g pasta', '1 dåse hakkede tomater', '1 løg', '2 gulerødder', '1 tsk oregano', 'salt', 'peber'],
 trin:['Brun kødet med løg.', 'Riv gulerødderne i, og tilsæt tomat og oregano.', 'Simr i 20 min.', 'Kog pastaen, og servér med sovsen.']},
{id:'n24-c-boller-tomat',kat:'Pasta & nudler',navn:'Kødboller i tomatsovs med spaghetti',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['400 g hakket svinekød', '1 æg', '3 spsk rasp', '1 dåse hakkede tomater', '1 løg', '300 g spaghetti', '1 tsk basilikum', 'salt'],
 trin:['Rør farsen med æg, rasp og salt, og form små boller.', 'Brun bollerne på panden.', 'Tilsæt løg, tomat og basilikum, og simr i 15 min.', 'Servér med spaghetti.']},
{id:'n24-c-spinatpasta',kat:'Pasta & nudler',navn:'Pasta med spinat og flødeost',foto:'',tid:20,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['300 g pasta', '200 g frossen spinat', '100 g flødeost', '1 fed hvidløg', '30 g revet ost', 'salt', 'peber'],
 trin:['Kog pastaen.', 'Varm spinat med hvidløg.', 'Rør flødeosten i med lidt pastavand.', 'Vend pastaen i, og drys ost over.']},
{id:'n24-c-wokris',kat:'Wok',navn:'Wok med ris, kål og æg',foto:'',tid:20,portioner:4,tags:['billig', 'hurtig'],
 ing:['200 g ris', '¼ hvidkål', '1 gulerod', '3 æg', '2 spsk sojasovs', '1 spsk olie'],
 trin:['Kog risene.', 'Steg snittet kål og revet gulerod i olie.', 'Rør æggene i.', 'Vend ris og soja i.']},
{id:'n24-c-kylling-sod-sur',kat:'Wok',navn:'Sød og sur kylling med ris',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['400 g kyllingebryst', '1 peberfrugt', '1 løg', '1 dåse ananas', '3 spsk ketchup', '2 spsk eddike', '2 spsk sojasovs', '1 spsk maizena', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kyllingen i stykker, og tilsæt løg og peberfrugt.', 'Rør ketchup, eddike, soja, ananassaft og maizena sammen, og hæld det over.', 'Kom ananas i, og kog til sovsen er tyk.']},
{id:'n24-c-tomat-linse-suppe',kat:'Supper',navn:'Tomatsuppe med røde linser',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 dåse hakkede tomater', '150 g røde linser', '1 løg', '1 gulerod', '1 l vand', '2 bouillonterninger', '1 tsk paprika', 'salt'],
 trin:['Svits løg og gulerod.', 'Tilsæt tomat, linser, vand, bouillon og paprika.', 'Kog i 20 min.', 'Blend suppen, og smag til.']},
{id:'n24-c-gulerods-ingefaer',kat:'Supper',navn:'Gulerodssuppe med kokos',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['800 g gulerødder', '1 løg', '1 stk ingefær', '1 dåse kokosmælk', '7 dl vand', '2 bouillonterninger', 'salt'],
 trin:['Skær gulerødder og løg i stykker.', 'Kog dem med revet ingefær, vand og bouillon i 20 min.', 'Blend med kokosmælken.', 'Smag til med salt.']},
{id:'n24-c-hokkaido-suppe',kat:'Supper',navn:'Græskarsuppe med brød',foto:'',tid:35,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 hokkaidogræskar', '1 løg', '1 l vand', '2 bouillonterninger', '1 dl madlavningsfløde', '4 skiver brød', 'salt', 'peber'],
 trin:['Skær græskarret i tern (skrællen må blive på).', 'Kog med løg, vand og bouillon i 20 min.', 'Blend, og rør fløden i.', 'Servér med ristet brød.']},
{id:'n24-c-rugbrod-aeg',kat:'Danske klassikere',navn:'Rugbrød med æg og rejer',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['4 æg', '150 g rejer', '8 skiver rugbrød', '2 spsk mayonnaise', 'citron', 'dild'],
 trin:['Kog æggene i 9 min.', 'Smør rugbrødet med mayonnaise.', 'Læg æg i skiver og rejer på.', 'Pynt med citron og dild.']},
{id:'n24-c-kartoffelmad',kat:'Danske klassikere',navn:'Kartoffelmad med purløg',foto:'',tid:10,portioner:4,tags:['billig', 'hurtig', 'vegetar'],
 ing:['6 kolde kogte kartofler', '4 skiver rugbrød', '2 spsk mayonnaise', 'purløg', 'salt', 'peber', 'smør'],
 trin:['Smør rugbrødet.', 'Læg kartofler i skiver på.', 'Kom en klat mayonnaise på.', 'Drys purløg, salt og peber over.']},
{id:'n24-c-tarteletter',kat:'Danske klassikere',navn:'Tarteletter med høns i asparges',foto:'',tid:40,portioner:4,tags:[],
 ing:['8 tarteletter', '300 g kogt kylling', '1 dåse asparges', '2 spsk smør', '2 spsk mel', '3 dl mælk', '1 dl aspargesvand', 'salt', 'peber'],
 trin:['Tænd ovnen på 175 grader, og varm tarteletterne i 5 min.', 'Lav sovs af smør, mel, mælk og aspargesvand.', 'Kom kylling og asparges i stykker i sovsen.', 'Fyld tarteletterne, og servér med det samme.']},
{id:'n24-c-hakkebof-loeg',kat:'Danske klassikere',navn:'Hakkebøf med bløde løg og kartofler',foto:'fotos/retter/v3/std-hakkeboef.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '3 løg', '1 kg kartofler', '2 spsk smør', '3 dl bouillon', '1 spsk mel', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Steg løgene bløde i smør, og tag dem af panden.', 'Form og steg 4 bøffer.', 'Lav sovs af bouillon og mel på panden, og servér med løgene.']},
{id:'n24-c-fisk-i-fad',kat:'Fisk',navn:'Fisk i fad med tomat og ris',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['500 g sej', '1 dåse hakkede tomater', '1 løg', '1 peberfrugt', '1 tsk oregano', '200 g ris', '1 spsk olie', 'salt'],
 trin:['Tænd ovnen på 200 grader, og kog risene.', 'Svits løg og peberfrugt, og tilsæt tomat og oregano.', 'Læg fisken i et fad, og hæld sovsen over.', 'Bag i 20 min.']},
{id:'n24-c-laksefrikadeller',kat:'Fisk',navn:'Laksefrikadeller med agurkesalat',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g laks', '1 æg', '3 spsk rasp', '1 løg', 'dild', '1 agurk', '2 spsk eddike', '1 spsk sukker', '2 spsk smør', 'salt'],
 trin:['Hak laksen fint.', 'Rør æg, rasp, revet løg, dild og salt i.', 'Steg frikadeller i smør 3 min. på hver side.', 'Snit agurken tyndt, og vend den med eddike, sukker og salt.']},
{id:'n24-c-rejepasta',kat:'Fisk',navn:'Pasta med rejer og citron',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g pasta', '200 g rejer', '1 citron', '2 fed hvidløg', '2 dl madlavningsfløde', 'persille', 'salt'],
 trin:['Kog pastaen.', 'Svits hvidløg, og hæld fløden ved.', 'Rør citronskal, citronsaft og rejer i.', 'Vend pastaen i, og drys persille over.']},
{id:'n24-c-groentsagstaerte',kat:'Grønt & vegetar',navn:'Grøntsagstærte med ost',foto:'fotos/retter/taerte.jpg',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 færdig tærtebund', '1 squash', '1 peberfrugt', '1 løg', '3 æg', '2 dl mælk', '100 g revet ost', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Steg grøntsagerne kort, og fordel dem i tærtebunden.', 'Pisk æg, mælk, ost, salt og peber.', 'Hæld det over, og bag i 35 min.']},
{id:'n24-c-kikaerte-karry',kat:'Grønt & vegetar',navn:'Kikærtekarry med ris',foto:'fotos/retter/v4/s-chana.jpg',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['2 dåser kikærter', '1 dåse hakkede tomater', '1 dåse kokosmælk', '1 løg', '2 tsk karry', '200 g ris', '100 g spinat', 'salt'],
 trin:['Kog risene.', 'Svits løget med karry.', 'Tilsæt kikærter, tomat og kokosmælk, og simr i 15 min.', 'Rør spinaten i, og servér med ris.']},
{id:'n24-c-bagte-kartofler-ost',kat:'Grønt & vegetar',navn:'Bagte kartofler med ost og broccoli',foto:'',tid:60,portioner:4,tags:['vegetar', 'billig'],
 ing:['4 store bagekartofler', '1 broccoli', '100 g revet ost', '1 dl creme fraiche', 'salt'],
 trin:['Bag kartoflerne ved 200 grader i 50 min.', 'Kog broccolien i små buketter.', 'Flæk kartoflerne, og fyld dem med broccoli, ost og creme fraiche.', 'Bag 5 min. mere, til osten smelter.']},
{id:'n24-c-svampe-risotto',kat:'Grønt & vegetar',navn:'Svamperisotto',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['250 g risottoris', '250 g champignon', '1 løg', '1 l grøntsagsbouillon', '50 g parmesan', '1 spsk smør', 'salt'],
 trin:['Steg svampe og løg i smør.', 'Tilsæt ris og lidt bouillon ad gangen under omrøring i 20 min.', 'Rør parmesan i.', 'Smag til.']},
{id:'n24-c-overnight-oats',kat:'Ris, korn & grød',navn:'Havregrød i glas til næste morgen',foto:'fotos/retter/v4/s-overnight.jpg',tid:5,portioner:4,tags:['billig', 'hurtig', 'vegetar'],
 ing:['2 dl havregryn', '3 dl mælk', '1 dl yoghurt', '1 banan', '100 g bær'],
 trin:['Rør havregryn, mælk og yoghurt sammen i to glas.', 'Stil dem i køleskabet natten over.', 'Kom banan i skiver og bær på om morgenen.']},
{id:'n24-c-mysli-bar',kat:'Ris, korn & grød',navn:'Hjemmelavede müslibarer',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['3 dl havregryn', '100 g rosiner', '50 g nødder', '3 spsk honning', '50 g smør', '1 æg'],
 trin:['Tænd ovnen på 180 grader.', 'Smelt smør og honning, og rør med de andre ting.', 'Tryk massen ud i en form med bagepapir.', 'Bag i 20 min., og skær i barer, når de er kolde.']},
{id:'n24-c-boller-billige',kat:'Bagning & kager',navn:'Billige morgenboller',foto:'fotos/retter/v9/bg-grovboller.jpg',tid:90,portioner:4,tags:['billig', 'vegetar'],
 ing:['25 g gær', '4 dl lunkent vand', '1 tsk salt', '1 spsk olie', '650 g hvedemel'],
 trin:['Rør gæren ud i vandet.', 'Tilsæt salt, olie og mel, og ælt dejen.', 'Lad den hæve 1 time, og form 16 boller.', 'Bag ved 225 grader i 12–15 min.']},
{id:'n24-c-banankage',kat:'Bagning & kager',navn:'Banankage af overmodne bananer',foto:'',tid:60,portioner:4,tags:['billig'],
 ing:['3 overmodne bananer', '2 æg', '150 g sukker', '100 g smør', '250 g hvedemel', '2 tsk bagepulver', '1 tsk kanel'],
 trin:['Tænd ovnen på 180 grader.', 'Mos bananerne, og rør med æg, sukker og smeltet smør.', 'Rør mel, bagepulver og kanel i.', 'Bag i en form i 45–50 min.']},
{id:'n24-c-drømmekage',kat:'Bagning & kager',navn:'Drømmekage fra Brovst',foto:'',tid:50,portioner:4,tags:[],
 ing:['3 æg', '300 g sukker', '250 g hvedemel', '2 tsk bagepulver', '2 dl mælk', '50 g smør', '125 g smør til fyld', '200 g kokosmel', '250 g brun farin', '1 dl mælk til fyld'],
 trin:['Tænd ovnen på 200 grader.', 'Pisk æg og sukker, og rør mel, bagepulver, mælk og smeltet smør i. Bag i en bradepande i 20 min.', 'Kog smør, kokos, farin og mælk sammen.', 'Fordel det på kagen, og bag 5 min. mere.']},
{id:'n24-c-chokoladekage-billig',kat:'Bagning & kager',navn:'Nem chokoladekage i bradepande',foto:'fotos/retter/v9/bg-chokoladekage.jpg',tid:40,portioner:4,tags:[],
 ing:['250 g smør', '4 æg', '400 g sukker', '4 spsk kakao', '300 g hvedemel', '2 tsk bagepulver', '2 dl mælk'],
 trin:['Tænd ovnen på 180 grader.', 'Smelt smørret, og rør alle ting sammen.', 'Hæld dejen i en bradepande med bagepapir.', 'Bag i 25 min.']},
{id:'n24-c-frugtgrod',kat:'Kage & dessert',navn:'Rabarbergrød med mælk',foto:'',tid:20,portioner:4,tags:['billig'],
 ing:['500 g rabarber', '1 dl vand', '100 g sukker', '2 spsk maizena', 'mælk'],
 trin:['Skær rabarberne i stykker, og kog dem med vand og sukker i 8 min.', 'Rør maizena ud i lidt koldt vand, og rør det i.', 'Kog op, til grøden er tyk.', 'Servér kold med mælk.']},
{id:'n24-c-is-banan',kat:'Kage & dessert',navn:'Hurtig banan-is uden sukker',foto:'',tid:5,portioner:4,tags:['billig', 'hurtig', 'vegetar'],
 ing:['3 frosne bananer', '1 dl mælk', '1 tsk vaniljesukker'],
 trin:['Skær de frosne bananer i stykker.', 'Blend dem med mælk og vanilje, til det er cremet.', 'Spis med det samme som blød is.']}
]);
Object.assign(CA_PRIS,{"n24-c-kylling-kartofler-ovn": 30.0, "n24-c-goulash-billig": 36.0, "n24-c-frikadeller-billig": 30.0, "n24-c-pasta-kodsovs": 26.0, "n24-c-boller-tomat": 28.0, "n24-c-spinatpasta": 18.0, "n24-c-wokris": 14.0, "n24-c-kylling-sod-sur": 28.0, "n24-c-tomat-linse-suppe": 12.0, "n24-c-gulerods-ingefaer": 16.0, "n24-c-hokkaido-suppe": 18.0, "n24-c-rugbrod-aeg": 32.0, "n24-c-kartoffelmad": 10.0, "n24-c-tarteletter": 42.0, "n24-c-hakkebof-loeg": 40.0, "n24-c-fisk-i-fad": 34.0, "n24-c-laksefrikadeller": 42.0, "n24-c-rejepasta": 38.0, "n24-c-groentsagstaerte": 30.0, "n24-c-kikaerte-karry": 18.0, "n24-c-bagte-kartofler-ost": 18.0, "n24-c-svampe-risotto": 30.0, "n24-c-overnight-oats": 10.0, "n24-c-mysli-bar": 20.0, "n24-c-boller-billige": 8.0, "n24-c-banankage": 16.0, "n24-c-dr\u00f8mmekage": 30.0, "n24-c-chokoladekage-billig": 24.0, "n24-c-frugtgrod": 14.0, "n24-c-is-banan": 8.0});
// Version 46
STD_OPSKRIFTER.push(...[
{id:'n24-d-kylling-pesto-pasta',kat:'Pasta & nudler',navn:'Pasta med kylling og pesto',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g pasta', '300 g kyllingebryst', '3 spsk pesto', '200 g cherrytomater', '30 g parmesan', '1 spsk olie', 'salt'],
 trin:['Kog pastaen.', 'Steg kyllingen i strimler i olie.', 'Vend pasta, kylling, pesto og halverede tomater sammen.', 'Drys parmesan over.']},
{id:'n24-d-lasagne-groent',kat:'Pasta & nudler',navn:'Grøntsagslasagne',foto:'fotos/retter/lasagne.jpg',tid:75,portioner:4,tags:['vegetar'],
 ing:['12 lasagneplader', '2 dåser hakkede tomater', '1 squash', '1 aubergine', '1 løg', '3 dl mælk', '2 spsk smør', '2 spsk mel', '150 g revet ost', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Steg grøntsagerne i tern, og kog dem med tomat i 10 min.', 'Lav hvid sovs af smør, mel og mælk.', 'Læg plader, grøntsagssovs og hvid sovs i lag, drys ost på, og bag i 40 min.']},
{id:'n24-d-nudler-kylling',kat:'Wok',navn:'Nudler med kylling og grøntsager',foto:'fotos/retter/pasta/oksenudler.jpg',tid:20,portioner:4,tags:['hurtig'],
 ing:['250 g nudler', '300 g kyllingebryst', '1 pose wokgrøntsager', '3 spsk sojasovs', '1 spsk sød chilisovs', '1 spsk olie'],
 trin:['Kog nudlerne.', 'Steg kyllingen i strimler.', 'Tilsæt grøntsagerne, og steg 5 min.', 'Vend nudler, soja og chilisovs i.']},
{id:'n24-d-ris-karry-groent',kat:'Wok',navn:'Grøntsagskarry med ris',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 pose frosne grøntsager', '1 løg', '2 tsk karry', '1 dåse kokosmælk', '200 g ris', 'salt'],
 trin:['Kog risene.', 'Svits løg og karry.', 'Tilsæt grøntsager og kokosmælk, og kog 10 min.', 'Servér med ris.']},
{id:'n24-d-flaeskesteg-billig',kat:'Kød & fars',navn:'Nakkesteg i ovn med kartofler',foto:'',tid:100,portioner:4,tags:['billig'],
 ing:['1 kg svinenakke', '1 kg kartofler', '2 løg', '1 tsk timian', '2 spsk olie', 'salt', 'peber'],
 trin:['Tænd ovnen på 180 grader.', 'Krydr nakken med salt, peber og timian.', 'Læg den i et fad med kartofler og løg i både, vendt i olie.', 'Steg i 1½ time, til kødet er mørt.']},
{id:'n24-d-pulled-pork',kat:'Kød & fars',navn:'Trævlet svinekød i burgerboller',foto:'',tid:240,portioner:4,tags:[],
 ing:['1 kg svinenakke', '2 spsk paprika', '1 spsk brun farin', '2 dl barbecuesovs', '2 dl vand', '8 burgerboller', '300 g hvidkål', '3 spsk mayonnaise'],
 trin:['Gnid kødet med paprika, farin og salt.', 'Steg det i en gryde med låg med vand ved 150 grader i 4 timer.', 'Træk kødet fra hinanden med to gafler, og vend det i barbecuesovs.', 'Servér i boller med coleslaw af kål og mayonnaise.']},
{id:'n24-d-kebab-spyd',kat:'Kød & fars',navn:'Krebinetter med ærter og kartofler',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['500 g hakket svinekød', '1 æg', '1 dl rasp', '2 spsk smør', '300 g frosne ærter', '1 kg kartofler', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Form 4 flade bøffer af farsen med salt og peber.', 'Vend dem i æg og rasp, og steg dem i smør 5 min. på hver side.', 'Servér med ærter og kartofler.']},
{id:'n24-d-kalkunfrikadeller',kat:'Kød & fars',navn:'Kalkunfrikadeller med bulgursalat',foto:'',tid:35,portioner:4,tags:[],
 ing:['400 g hakket kalkun', '1 æg', '3 spsk havregryn', '1 løg', '150 g bulgur', '1 agurk', '2 tomater', '1 citron', '1 spsk olie', 'salt'],
 trin:['Kog bulguren.', 'Rør farsen med æg, havregryn, revet løg og salt, og steg frikadeller i olie.', 'Skær agurk og tomat i tern.', 'Vend bulguren med grønt, citron og salt.']},
{id:'n24-d-oksegryde',kat:'Kød & fars',navn:'Oksegryde med rodfrugter',foto:'',tid:150,portioner:4,tags:[],
 ing:['600 g oksebov i tern', '2 løg', '3 gulerødder', '2 pastinakker', '1 spsk tomatpuré', '5 dl bouillon', '2 laurbærblade', '1 kg kartofler', 'salt', 'peber'],
 trin:['Brun kødet i portioner.', 'Tilsæt løg, tomatpuré, bouillon og laurbær, og simr under låg i 1½ time.', 'Kom rodfrugterne i, og kog 30 min. mere.', 'Servér med kogte kartofler.']},
{id:'n24-d-kartoffel-porre-taerte',kat:'Grønt & vegetar',navn:'Kartoffel- og porretærte',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 færdig tærtebund', '3 kogte kartofler', '2 porrer', '3 æg', '2 dl mælk', '100 g revet ost', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Svits porren, og læg den med kartoffelskiver i bunden.', 'Pisk æg, mælk, ost, salt og peber, og hæld over.', 'Bag i 35 min.']},
{id:'n24-d-boennebof',kat:'Grønt & vegetar',navn:'Bønnebøffer med ovnkartofler',foto:'',tid:45,portioner:4,tags:['billig', 'vegetar'],
 ing:['2 dåser kidneybønner', '1 løg', '1 æg', '1 dl havregryn', '1 tsk spidskommen', '1 kg kartofler', '2 spsk olie', 'salt'],
 trin:['Tænd ovnen på 220 grader, og bag kartoffelbåde i olie og salt i 35 min.', 'Mos bønnerne, og rør løg, æg, havregryn, spidskommen og salt i.', 'Form bøffer, og steg dem i olie 4 min. på hver side.', 'Servér med kartoflerne.']},
{id:'n24-d-spinatpandekager',kat:'Grønt & vegetar',navn:'Spinatpandekager med flødeost',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['250 g hvedemel', '5 dl mælk', '3 æg', '200 g frossen spinat', '200 g flødeost', '100 g revet ost', 'salt'],
 trin:['Pisk mel, mælk og æg til en dej, og steg 8 pandekager.', 'Varm spinaten, og rør flødeosten i.', 'Fyld pandekagerne, og rul dem.', 'Drys ost over, og bag ved 200 grader i 10 min.']},
{id:'n24-d-hytteostesalat',kat:'Billigt & sundt',navn:'Kartoffelsalat med æg og hytteost',foto:'',tid:25,portioner:4,tags:['vegetar', 'billig'],
 ing:['800 g kartofler', '3 æg', '200 g hytteost', '1 rødløg', 'purløg', 'salt', 'peber'],
 trin:['Kog kartofler og æg.', 'Skær kartoflerne i stykker, og vend dem med hytteost.', 'Kom hakket rødløg og purløg i.', 'Pynt med æg i både.']},
{id:'n24-d-boghvedegrod',kat:'Ris, korn & grød',navn:'Boghvedegrød med bær',foto:'',tid:15,portioner:4,tags:['vegetar'],
 ing:['2 dl boghvedegryn', '5 dl vand', '2 dl mælk', '100 g bær', '1 spsk honning', '1 knivspids salt'],
 trin:['Kog boghvede i vand med salt i 10 min.', 'Rør mælken i, og kog op.', 'Kom bær ovenpå.', 'Dryp med honning.']},
{id:'n24-d-kyllingesalat-pasta',kat:'Billigt & sundt',navn:'Pastasalat med kylling og majs',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['250 g pasta', '300 g kyllingebryst', '1 dåse majs', '1 peberfrugt', '3 spsk mayonnaise', '2 spsk yoghurt', 'salt'],
 trin:['Kog pastaen, og skyl den kold.', 'Steg kyllingen, og skær den i stykker.', 'Skær peberfrugten i tern.', 'Bland det hele med mayonnaise, yoghurt og salt.']},
{id:'n24-d-torsk-ovn-tomat',kat:'Fisk',navn:'Torsk i ovn med tomat og oliven',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g torskefilet', '300 g cherrytomater', '50 g oliven', '1 citron', '2 spsk olie', '800 g kartofler', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader, og kog kartoflerne.', 'Læg fisken i et fad med tomater og oliven.', 'Dryp med olie og citron, og krydr.', 'Bag i 15–18 min.']},
{id:'n24-d-rejer-nudler',kat:'Fisk',navn:'Nudler med rejer og hvidløg',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['250 g nudler', '200 g rejer', '3 fed hvidløg', '2 forårsløg', '3 spsk sojasovs', '1 spsk olie'],
 trin:['Kog nudlerne.', 'Steg hvidløg i olie.', 'Tilsæt rejer og nudler.', 'Vend soja og forårsløg i.']},
{id:'n24-d-fiskesuppe-billig',kat:'Fisk',navn:'Billig fiskesuppe med kartofler',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['400 g sej', '3 kartofler', '2 gulerødder', '1 porre', '1 l vand', '2 bouillonterninger', '1 dl madlavningsfløde', 'dild', 'salt'],
 trin:['Kog kartofler, gulerødder og porre i vand med bouillon i 15 min.', 'Kom fisken i stykker i, og lad den trække 6 min.', 'Rør fløden i.', 'Drys dild over.']},
{id:'n24-d-burrito-bowl',kat:'Mexicansk & street food',navn:'Burrito-skål med ris og bønner',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['200 g ris', '1 dåse sorte bønner', '1 dåse majs', '1 avocado', '1 dl salsa', '1 dl creme fraiche', '1 lime', 'salt'],
 trin:['Kog risene.', 'Varm bønner og majs.', 'Fordel i skåle med avocado, salsa og creme fraiche.', 'Pres lime over.']},
{id:'n24-d-taco-pande',kat:'Mexicansk & street food',navn:'Taco-pande med kartofler',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['400 g hakket oksekød', '600 g kartofler', '1 pose tacokrydderi', '1 dåse majs', '100 g revet ost', '1 dl creme fraiche'],
 trin:['Skær kartoflerne i små tern, og steg dem møre.', 'Brun kødet med tacokrydderi.', 'Vend majs og kartofler i.', 'Drys ost over, og servér med creme fraiche.']},
{id:'n24-d-hotdog',kat:'Unges favoritter',navn:'Hjemmelavede hotdogs',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['8 pølser', '8 pølsebrød', 'ketchup', 'sennep', 'remoulade', 'ristede løg', 'agurkesalat'],
 trin:['Varm pølserne i vand eller på panden.', 'Varm brødene.', 'Læg pølserne i brødene.', 'Kom ketchup, sennep, remoulade, ristede løg og agurkesalat på.']},
{id:'n24-d-pizza-plade',kat:'Unges favoritter',navn:'Pizza på bradepande',foto:'fotos/retter/pizza.jpg',tid:60,portioner:4,tags:[],
 ing:['25 g gær', '3 dl lunkent vand', '1 spsk olie', '500 g hvedemel', '1 tsk salt', '2 dl tomatsovs', '200 g revet mozzarella', '150 g skinke', '1 peberfrugt'],
 trin:['Rør gær, vand, olie, mel og salt til en dej, og lad den hæve 30 min.', 'Rul den ud på en bradepande.', 'Kom tomatsovs, ost, skinke og peberfrugt på.', 'Bag ved 225 grader i 15–18 min.']},
{id:'n24-d-chicken-nuggets',kat:'Unges favoritter',navn:'Hjemmelavede kyllingenuggets',foto:'',tid:30,portioner:4,tags:[],
 ing:['400 g kyllingebryst', '1 æg', '1 dl rasp', '2 spsk mel', '1 tsk paprika', '1 kg kartofler', '2 spsk olie', 'salt'],
 trin:['Tænd ovnen på 220 grader, og bag kartoffelbåde i olie i 30 min.', 'Skær kyllingen i stykker, og vend den i mel, æg og rasp med paprika og salt.', 'Læg dem på bagepapir, og bag i 15 min.', 'Servér med ketchup.']},
{id:'n24-d-smoothie-groen',kat:'Smoothies',navn:'Grøn smoothie med spinat og banan',foto:'fotos/retter/v4/sm-groen.jpg',tid:5,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['1 håndfuld spinat', '1 banan', '1 æble', '2 dl appelsinjuice', 'isterninger'],
 trin:['Skær frugten i stykker.', 'Blend alt, til det er glat.']},
{id:'n24-d-pandekagekage',kat:'Kage & dessert',navn:'Pandekagelagkage med bær',foto:'',tid:40,portioner:4,tags:[],
 ing:['1 portion pandekager (ca. 10 stk.)', '3 dl piskefløde', '300 g bær', '2 spsk syltetøj'],
 trin:['Pisk fløden.', 'Læg pandekager i lag med syltetøj, flødeskum og bær.', 'Slut med flødeskum og bær øverst.', 'Stil på køl i 30 min.']},
{id:'n24-d-havrekiks',kat:'Bagning & kager',navn:'Havrekiks',foto:'fotos/retter/v9/bg-havrekager.jpg',tid:30,portioner:4,tags:['billig'],
 ing:['100 g smør', '100 g sukker', '1 æg', '2 dl havregryn', '1 dl hvedemel', '½ tsk bagepulver'],
 trin:['Tænd ovnen på 200 grader.', 'Rør smør og sukker, og tilsæt æg.', 'Rør havregryn, mel og bagepulver i.', 'Sæt små klatter på bagepapir, og bag i 8–10 min.']}
]);
Object.assign(CA_PRIS,{"n24-d-kylling-pesto-pasta": 32.0, "n24-d-lasagne-groent": 34.0, "n24-d-nudler-kylling": 30.0, "n24-d-ris-karry-groent": 16.0, "n24-d-flaeskesteg-billig": 40.0, "n24-d-pulled-pork": 45.0, "n24-d-kebab-spyd": 30.0, "n24-d-kalkunfrikadeller": 36.0, "n24-d-oksegryde": 60.0, "n24-d-kartoffel-porre-taerte": 24.0, "n24-d-boennebof": 16.0, "n24-d-spinatpandekager": 22.0, "n24-d-hytteostesalat": 18.0, "n24-d-boghvedegrod": 12.0, "n24-d-kyllingesalat-pasta": 26.0, "n24-d-torsk-ovn-tomat": 48.0, "n24-d-rejer-nudler": 36.0, "n24-d-fiskesuppe-billig": 28.0, "n24-d-burrito-bowl": 20.0, "n24-d-taco-pande": 26.0, "n24-d-hotdog": 24.0, "n24-d-pizza-plade": 30.0, "n24-d-chicken-nuggets": 30.0, "n24-d-smoothie-groen": 10.0, "n24-d-pandekagekage": 28.0, "n24-d-havrekiks": 12.0});
// Version 47
STD_OPSKRIFTER.push(...[
{id:'n24-e-kyllingegryde-fl',kat:'Kød & fars',navn:'Kyllingegryde i flødesovs med ris',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 løg', '250 g champignon', '2,5 dl madlavningsfløde', '1 tsk paprika', '200 g ris', '1 spsk olie', 'salt'],
 trin:['Kog risene.', 'Brun kyllingen i stykker i olie.', 'Tilsæt løg og svampe, og steg 5 min.', 'Hæld fløde og paprika ved, og simr i 10 min.']},
{id:'n24-e-svinekoteletter',kat:'Kød & fars',navn:'Svinekoteletter med bløde løg og kartofler',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['4 svinekoteletter', '3 løg', '1 kg kartofler', '2 spsk smør', '3 dl bouillon', '1 spsk mel', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Steg koteletterne i smør 4 min. på hver side, og tag dem af.', 'Steg løgene bløde på panden.', 'Lav sovs med bouillon og mel, og servér.']},
{id:'n24-e-kyllingelaar-honning',kat:'Kød & fars',navn:'Kyllingelår med honning og soja',foto:'',tid:50,portioner:4,tags:['billig'],
 ing:['8 kyllingeunderlår', '3 spsk sojasovs', '2 spsk honning', '2 fed hvidløg', '200 g ris', '1 broccoli'],
 trin:['Tænd ovnen på 200 grader.', 'Vend lårene i soja, honning og hvidløg.', 'Bag dem i 40 min., og vend dem en gang.', 'Servér med ris og kogt broccoli.']},
{id:'n24-e-farsbrod-ost',kat:'Kød & fars',navn:'Farsbrød med ost og bacon',foto:'',tid:70,portioner:4,tags:[],
 ing:['500 g hakket svine- og kalvekød', '1 æg', '1 dl rasp', '1 dl mælk', '1 løg', '100 g ost i skiver', '100 g bacon', '1 kg kartofler', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Rør farsen med æg, rasp, mælk, løg, salt og peber.', 'Tryk halvdelen i en form, læg ost på, og dæk med resten. Læg bacon over.', 'Bag i 50 min., og servér med kartofler.']},
{id:'n24-e-kaalpolser',kat:'Danske klassikere',navn:'Grønkålssuppe med pølser',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['300 g grønkål', '3 kartofler', '1 løg', '1,2 l vand', '2 bouillonterninger', '4 pølser', 'salt'],
 trin:['Kog kartofler og løg i vand med bouillon i 15 min.', 'Kom snittet grønkål i, og kog 5 min.', 'Blend halvdelen af suppen.', 'Kom pølser i skiver i, og varm igennem.']},
{id:'n24-e-plukfisk',kat:'Danske klassikere',navn:'Plukfisk',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['500 g torsk eller sej', '800 g kartofler', '30 g smør', '2 spsk mel', '4 dl mælk', '1 spsk sennep', 'purløg', 'salt', 'peber'],
 trin:['Kog kartoflerne, og skær dem i tern.', 'Pocher fisken i let saltet vand i 6 min., og pluk den i stykker.', 'Lav en hvid sovs af smør, mel og mælk, og rør sennep i.', 'Vend fisk og kartofler i sovsen, og drys purløg over.']},
{id:'n24-e-sild-rugbrod',kat:'Danske klassikere',navn:'Stegte sild i eddike',foto:'',tid:30,portioner:4,tags:[],
 ing:['8 sildefileter', '3 spsk rugmel', '2 spsk smør', '3 dl eddike', '2 dl sukker', '1 dl vand', '1 løg', '5 peberkorn', '2 laurbærblade'],
 trin:['Vend sildene i rugmel med salt, og steg dem i smør.', 'Kog eddike, sukker, vand, peber og laurbær op, og lad lagen køle af.', 'Læg sild og løg i et fad, og hæld lagen over.', 'Lad dem trække i køleskabet natten over.']},
{id:'n24-e-kartoffelsuppe-groent',kat:'Supper',navn:'Kartoffelsuppe med grønt og ost',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['800 g kartofler', '1 porre', '1 gulerod', '1,2 l vand', '2 bouillonterninger', '50 g revet ost', 'purløg', 'salt'],
 trin:['Skær grøntsagerne i stykker, og kog dem i vand med bouillon i 20 min.', 'Blend suppen.', 'Rør osten i.', 'Drys purløg over.']},
{id:'n24-e-bonnesuppe-bacon',kat:'Supper',navn:'Hvid bønnesuppe med bacon',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['2 dåser hvide bønner', '1 løg', '2 gulerødder', '100 g bacon', '1 l vand', '2 bouillonterninger', '1 tsk timian', 'salt'],
 trin:['Steg bacon sprødt, og tag det af.', 'Svits løg og gulerødder i fedtet.', 'Tilsæt bønner, vand, bouillon og timian, og kog 15 min.', 'Blend halvdelen, og drys bacon over.']},
{id:'n24-e-minestrone2',kat:'Supper',navn:'Hurtig minestrone med pasta og bønner',foto:'fotos/retter/v4/s-minestrone.jpg',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 løg', '2 gulerødder', '1 squash', '1 dåse hakkede tomater', '1 dåse hvide bønner', '100 g små pasta', '1,2 l vand', '2 bouillonterninger', 'parmesan'],
 trin:['Svits løg og gulerødder.', 'Tilsæt tomat, vand og bouillon, og kog 10 min.', 'Kom squash, bønner og pasta i, og kog til pastaen er mør.', 'Servér med parmesan.']},
{id:'n24-e-kyllingesuppe-nudler',kat:'Supper',navn:'Kyllingesuppe med nudler og ingefær',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g kyllingebryst', '100 g nudler', '1 stk ingefær', '2 gulerødder', '1,5 l hønsebouillon', '2 forårsløg', '2 spsk sojasovs'],
 trin:['Kog bouillon med revet ingefær.', 'Kom kylling i tynde skiver og gulerødder i, og kog 8 min.', 'Tilsæt nudlerne, og kog 3 min.', 'Smag til med soja, og drys forårsløg over.']},
{id:'n24-e-ovnret-poelse',kat:'Billigt & sundt',navn:'Ovnret med pølser, kartofler og peberfrugt',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['6 pølser', '800 g kartofler', '2 peberfrugter', '2 løg', '2 spsk olie', '1 tsk paprika', 'salt'],
 trin:['Tænd ovnen på 220 grader.', 'Skær kartofler, peberfrugt og løg i stykker, og vend dem i olie, paprika og salt.', 'Bag i 25 min.', 'Læg pølserne ovenpå, og bag 15 min. mere.']},
{id:'n24-e-pastagratin-skinke',kat:'Billigt & sundt',navn:'Pastagratin med skinke og ærter',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['300 g pasta', '150 g skinke', '200 g frosne ærter', '3 dl mælk', '2 spsk smør', '2 spsk mel', '100 g revet ost', 'salt'],
 trin:['Tænd ovnen på 200 grader, og kog pastaen.', 'Lav en hvid sovs af smør, mel og mælk.', 'Bland pasta, skinke, ærter og sovs i et fad.', 'Drys ost på, og bag i 20 min.']},
{id:'n24-e-risfrikadeller',kat:'Billigt & sundt',navn:'Risfrikadeller med grønt',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['300 g kogte ris', '2 æg', '1 gulerod', '3 spsk mel', '50 g revet ost', '1 spsk olie', 'salt'],
 trin:['Riv guleroden.', 'Rør ris, æg, gulerod, mel, ost og salt sammen.', 'Steg små frikadeller i olie 3 min. på hver side.', 'Servér med salat.']},
{id:'n24-e-linsedhal-ris',kat:'Billigt & sundt',navn:'Linsedhal med ris',foto:'fotos/retter/dhal.jpg',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['200 g røde linser', '1 løg', '2 fed hvidløg', '1 tsk gurkemeje', '1 tsk spidskommen', '1 dåse hakkede tomater', '200 g ris', 'salt'],
 trin:['Kog risene.', 'Svits løg, hvidløg og krydderier.', 'Tilsæt linser, tomat og 6 dl vand, og kog 20 min.', 'Smag til med salt, og servér med ris.']},
{id:'n24-e-aeg-broccoli',kat:'Billigt & sundt',navn:'Æggekage med broccoli og ost',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['6 æg', '1 broccoli', '1 dl mælk', '50 g revet ost', '1 spsk smør', 'salt', 'peber'],
 trin:['Kog broccolien i små buketter i 3 min.', 'Pisk æg, mælk, salt og peber.', 'Læg broccoli på panden i smør, og hæld æggene over.', 'Drys ost på, læg låg på, og steg ved svag varme i 10 min.']},
{id:'n24-e-kartofler-kvark',kat:'Billigt & sundt',navn:'Kogte kartofler med kvark og radiser',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 kg små kartofler', '250 g kvark', '1 bundt radiser', '1 bundt purløg', '1 fed hvidløg', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Rør kvark med hakket purløg, revet hvidløg, salt og peber.', 'Skær radiserne i skiver.', 'Servér kartoflerne med kvark og radiser.']},
{id:'n24-e-blomkaal-gratin',kat:'Grønt & vegetar',navn:'Blomkålsgratin',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['1 blomkål', '2 spsk smør', '2 spsk mel', '3 dl mælk', '100 g revet ost', 'muskatnød', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Kog blomkålen i buketter i 5 min.', 'Lav en ostesovs af smør, mel, mælk, halvdelen af osten og muskat.', 'Hæld sovsen over kålen, drys resten af osten på, og bag i 20 min.']},
{id:'n24-e-fyldt-peberfrugt',kat:'Grønt & vegetar',navn:'Fyldte peberfrugter med ris og ost',foto:'',tid:50,portioner:4,tags:['vegetar'],
 ing:['4 peberfrugter', '150 g ris', '1 dåse hakkede tomater', '1 løg', '100 g revet ost', '1 tsk oregano', 'salt'],
 trin:['Tænd ovnen på 200 grader, og kog risene.', 'Bland ris, tomat, hakket løg, oregano og halvdelen af osten.', 'Skær toppen af peberfrugterne, og fyld dem.', 'Drys resten af osten på, og bag i 30 min.']},
{id:'n24-e-squashfrikadeller',kat:'Grønt & vegetar',navn:'Squashfrikadeller med feta',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['2 squash', '100 g feta', '2 æg', '4 spsk mel', '1 bundt dild', '1 spsk olie', 'salt'],
 trin:['Riv squashen, og pres vandet ud.', 'Rør feta, æg, mel, dild og salt i.', 'Steg små frikadeller i olie 3 min. på hver side.', 'Servér med yoghurt.']},
{id:'n24-e-laks-ris-skaal',kat:'Fisk',navn:'Laks og ris i skål med agurk',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g laks', '200 g ris', '1 agurk', '1 avocado', '2 spsk sojasovs', '1 spsk sesamfrø'],
 trin:['Kog risene.', 'Steg laksen 3 min. på hver side, og del den i stykker.', 'Skær agurk og avocado.', 'Fordel i skåle, dryp med soja, og drys sesam over.']},
{id:'n24-e-fisk-paneret',kat:'Fisk',navn:'Paneret fisk med kartofler og remoulade',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['500 g sej', '1 æg', '1 dl rasp', '2 spsk mel', '2 spsk smør', '1 kg kartofler', 'remoulade', 'citron', 'salt'],
 trin:['Kog kartoflerne.', 'Vend fisken i mel, æg og rasp med salt.', 'Steg den i smør 3–4 min. på hver side.', 'Servér med remoulade og citron.']},
{id:'n24-e-tunpizza',kat:'Unges favoritter',navn:'Tortillapizza med tun',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['4 store tortillas', '1 dl tomatsovs', '1 dåse tun', '1 rødløg', '150 g revet mozzarella', '1 tsk oregano'],
 trin:['Tænd ovnen på 225 grader.', 'Smør tomatsovs på tortillaerne.', 'Fordel tun, løg, ost og oregano.', 'Bag i 8 min.']},
{id:'n24-e-burger-oksekod',kat:'Unges favoritter',navn:'Klassisk burger med pommes frites',foto:'fotos/retter/burger.jpg',tid:35,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '4 burgerboller', '4 skiver ost', '1 tomat', 'salat', '1 rødløg', '600 g frosne pommes frites', 'ketchup', 'salt'],
 trin:['Bag pommes frites efter pakken.', 'Form 4 bøffer, krydr med salt, og steg dem 3–4 min. på hver side.', 'Læg ost på til sidst.', 'Byg burgerne med salat, tomat, løg og ketchup.']},
{id:'n24-e-mac-ost-pande',kat:'Unges favoritter',navn:'Makaroni med ost på panden',foto:'',tid:20,portioner:4,tags:['billig', 'hurtig', 'vegetar'],
 ing:['300 g makaroni', '3 dl mælk', '150 g revet ost', '1 spsk smør', 'salt'],
 trin:['Kog makaronien.', 'Hæld vandet fra, og kom smør og mælk i gryden.', 'Rør osten i, til den smelter.', 'Smag til med salt.']},
{id:'n24-e-yoghurt-mysli',kat:'Ris, korn & grød',navn:'Yoghurt med müsli og frugt',foto:'',tid:5,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['5 dl yoghurt', '1 dl müsli', '1 banan', '1 æble'],
 trin:['Kom yoghurt i skåle.', 'Skær frugten i stykker.', 'Kom frugt og müsli ovenpå.']},
{id:'n24-e-citronkage',kat:'Bagning & kager',navn:'Citronkage i form',foto:'',tid:60,portioner:4,tags:[],
 ing:['200 g smør', '200 g sukker', '4 æg', '200 g hvedemel', '1 tsk bagepulver', '2 citroner', '150 g flormelis'],
 trin:['Tænd ovnen på 175 grader.', 'Pisk smør og sukker, og rør æggene i.', 'Rør mel, bagepulver og revet citronskal i, og bag i en form i 45 min.', 'Rør flormelis med citronsaft, og hæld glasuren over den kolde kage.']},
{id:'n24-e-boller-rosin',kat:'Bagning & kager',navn:'Bløde boller med rosiner',foto:'',tid:100,portioner:4,tags:[],
 ing:['50 g gær', '5 dl lunken mælk', '50 g smør', '2 spsk sukker', '1 tsk salt', '100 g rosiner', '800 g hvedemel', '1 æg'],
 trin:['Rør gæren ud i mælken, og tilsæt smeltet smør, sukker og salt.', 'Ælt mel og rosiner i, og lad dejen hæve 45 min.', 'Form 20 boller, og lad dem hæve 20 min.', 'Pensl med æg, og bag ved 210 grader i 12–15 min.']}
]);
Object.assign(CA_PRIS,{"n24-e-kyllingegryde-fl": 32.0, "n24-e-svinekoteletter": 36.0, "n24-e-kyllingelaar-honning": 30.0, "n24-e-farsbrod-ost": 38.0, "n24-e-kaalpolser": 24.0, "n24-e-plukfisk": 30.0, "n24-e-sild-rugbrod": 28.0, "n24-e-kartoffelsuppe-groent": 14.0, "n24-e-bonnesuppe-bacon": 20.0, "n24-e-minestrone2": 16.0, "n24-e-kyllingesuppe-nudler": 26.0, "n24-e-ovnret-poelse": 24.0, "n24-e-pastagratin-skinke": 24.0, "n24-e-risfrikadeller": 12.0, "n24-e-linsedhal-ris": 12.0, "n24-e-aeg-broccoli": 14.0, "n24-e-kartofler-kvark": 14.0, "n24-e-blomkaal-gratin": 20.0, "n24-e-fyldt-peberfrugt": 22.0, "n24-e-squashfrikadeller": 18.0, "n24-e-laks-ris-skaal": 48.0, "n24-e-fisk-paneret": 30.0, "n24-e-tunpizza": 20.0, "n24-e-burger-oksekod": 40.0, "n24-e-mac-ost-pande": 14.0, "n24-e-yoghurt-mysli": 12.0, "n24-e-citronkage": 22.0, "n24-e-boller-rosin": 14.0});
// Version 48
STD_OPSKRIFTER.push(...[
{id:'n24-f-spaghetti-carbonara',kat:'Pasta & nudler',navn:'Spaghetti carbonara',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g spaghetti', '150 g bacon', '3 æg', '50 g parmesan', 'peber', 'salt'],
 trin:['Kog spaghettien.', 'Steg baconen sprød.', 'Pisk æg og revet parmesan.', 'Vend den varme pasta med bacon og æggemassen væk fra varmen, så det bliver cremet. Drys peber over.']},
{id:'n24-f-penne-arrabbiata',kat:'Pasta & nudler',navn:'Penne med stærk tomatsovs',foto:'fotos/retter/pasta/arrabbiata.jpg',tid:20,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['300 g penne', '1 dåse hakkede tomater', '2 fed hvidløg', '1 tsk chiliflager', '2 spsk olie', 'persille', 'salt'],
 trin:['Kog pastaen.', 'Svits hvidløg og chili i olie.', 'Tilsæt tomat, og kog 10 min.', 'Vend pastaen i, og drys persille over.']},
{id:'n24-f-pasta-tun-citron',kat:'Pasta & nudler',navn:'Pasta med tun, citron og kapers',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['300 g pasta', '1 dåse tun i olie', '1 citron', '2 spsk kapers', 'persille', 'peber'],
 trin:['Kog pastaen.', 'Dræn tunen.', 'Vend pasta, tun, citronsaft, revet skal og kapers.', 'Drys persille og peber over.']},
{id:'n24-f-gnocchi-tomat',kat:'Pasta & nudler',navn:'Gnocchi i tomatsovs med mozzarella',foto:'',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['500 g gnocchi', '1 dåse hakkede tomater', '1 fed hvidløg', '1 kugle mozzarella', 'basilikum', '1 spsk olie', 'salt'],
 trin:['Kog gnocchien til de flyder op.', 'Kog tomat og hvidløg i olie i 8 min.', 'Vend gnocchien i sovsen, og læg mozzarella i stykker på.', 'Læg låg på, til osten smelter. Pynt med basilikum.']},
{id:'n24-f-pad-thai',kat:'Wok',navn:'Nem pad thai med kylling',foto:'',tid:25,portioner:4,tags:[],
 ing:['200 g risnudler', '300 g kyllingebryst', '2 æg', '100 g bønnespirer', '3 spsk sojasovs', '1 spsk sukker', '1 lime', '50 g peanuts', '2 forårsløg', '1 spsk olie'],
 trin:['Læg nudlerne i blød efter pakken.', 'Steg kyllingen i strimler, og skub den til siden. Rør æggene i.', 'Tilsæt nudler, soja, sukker og limesaft, og vend det hele.', 'Kom bønnespirer, hakkede peanuts og forårsløg over.']},
{id:'n24-f-stegte-nudler-svin',kat:'Wok',navn:'Stegte nudler med svinekød og kål',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['250 g nudler', '300 g svinekød i strimler', '¼ spidskål', '1 gulerod', '3 spsk sojasovs', '1 spsk olie'],
 trin:['Kog nudlerne.', 'Steg kødet ved høj varme.', 'Tilsæt snittet kål og gulerod, og steg 4 min.', 'Vend nudler og soja i.']},
{id:'n24-f-butter-chicken',kat:'Kød & fars',navn:'Smørkylling med ris (butter chicken)',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 løg', '2 fed hvidløg', '1 stk ingefær', '2 tsk garam masala', '1 dåse hakkede tomater', '2 dl madlavningsfløde', '30 g smør', '200 g ris', 'salt'],
 trin:['Kog risene.', 'Brun kyllingen i smør, og tag den af.', 'Svits løg, hvidløg, ingefær og garam masala, og tilsæt tomat. Kog 10 min., og blend.', 'Kom fløde og kylling i, og simr i 10 min.']},
{id:'n24-f-souvlaki',kat:'Kød & fars',navn:'Græske svinespyd med tzatziki',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g svinekød i tern', '1 citron', '2 spsk olie', '2 tsk oregano', '4 pitabrød', '2 dl tzatziki', '2 tomater', '1 rødløg'],
 trin:['Vend kødet i citron, olie, oregano og salt, og lad det trække 20 min.', 'Sæt kødet på spyd.', 'Steg dem på panden eller grill i 10 min.', 'Servér i pita med tzatziki, tomat og løg.']},
{id:'n24-f-moussaka',kat:'Kød & fars',navn:'Nem moussaka',foto:'',tid:80,portioner:4,tags:[],
 ing:['2 auberginer', '400 g hakket oksekød', '1 løg', '1 dåse hakkede tomater', '1 tsk kanel', '3 dl mælk', '2 spsk smør', '2 spsk mel', '1 æg', '50 g revet ost', '2 spsk olie', 'salt'],
 trin:['Tænd ovnen på 200 grader. Skær aubergine i skiver, pensl med olie, og bag dem 15 min.', 'Brun kødet med løg, tilsæt tomat og kanel, og kog 10 min.', 'Lav hvid sovs af smør, mel og mælk, og rør ægget i.', 'Læg aubergine og kød i lag, hæld sovsen over, drys ost på, og bag 30 min.']},
{id:'n24-f-kofta',kat:'Kød & fars',navn:'Kofta-bøffer med bulgur og yoghurt',foto:'',tid:35,portioner:4,tags:[],
 ing:['400 g hakket lam eller okse', '1 løg', '1 tsk spidskommen', '1 tsk paprika', 'persille', '150 g bulgur', '2 dl yoghurt', '1 agurk', 'salt'],
 trin:['Kog bulguren.', 'Rør kødet med revet løg, krydderier, persille og salt.', 'Form aflange bøffer, og steg dem 4 min. på hver side.', 'Servér med bulgur, yoghurt og agurk.']},
{id:'n24-f-chili-sin-carne',kat:'Grønt & vegetar',navn:'Chili sin carne med linser',foto:'',tid:40,portioner:4,tags:['billig', 'vegetar'],
 ing:['150 g røde linser', '1 dåse kidneybønner', '2 dåser hakkede tomater', '1 løg', '1 peberfrugt', '2 tsk chilikrydderi', '1 tsk spidskommen', '200 g ris', 'salt'],
 trin:['Kog risene.', 'Svits løg, peberfrugt og krydderier.', 'Tilsæt linser, tomat, bønner og 3 dl vand, og kog 20 min.', 'Smag til, og servér med ris.']},
{id:'n24-f-groen-karry-groent',kat:'Grønt & vegetar',navn:'Grøn karry med grøntsager',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['2 spsk grøn karrypasta', '1 dåse kokosmælk', '1 broccoli', '1 peberfrugt', '200 g sukkerærter', '200 g ris', '1 lime'],
 trin:['Kog risene.', 'Varm karrypastaen, og rør kokosmælken i.', 'Kom grøntsagerne i, og kog 6 min.', 'Pres lime over, og servér med ris.']},
{id:'n24-f-halloumi-salat',kat:'Grønt & vegetar',navn:'Salat med stegt halloumi',foto:'',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['250 g halloumi', '1 hjertesalat', '200 g cherrytomater', '1 agurk', '1 dåse kikærter', '2 spsk olie', '1 citron', 'salt'],
 trin:['Skær halloumien i skiver, og steg den gylden.', 'Skær salat, tomater og agurk.', 'Skyl kikærterne.', 'Bland det hele, og dryp med olie og citron.']},
{id:'n24-f-falafel-hjemme',kat:'Grønt & vegetar',navn:'Hjemmelavede falafler i pita',foto:'fotos/retter/falafel.jpg',tid:40,portioner:4,tags:['vegetar', 'billig'],
 ing:['2 dåser kikærter', '1 løg', '2 fed hvidløg', '1 bundt persille', '1 tsk spidskommen', '4 spsk mel', '4 pitabrød', '2 dl yoghurt', '2 spsk olie', 'salt'],
 trin:['Dræn kikærterne godt.', 'Blend dem groft med løg, hvidløg, persille, spidskommen, mel og salt.', 'Form små boller, tryk dem flade, og steg dem i olie.', 'Servér i pita med yoghurt og salat.']},
{id:'n24-f-coleslaw-kylling',kat:'Billigt & sundt',navn:'Coleslaw med kylling i wrap',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g kyllingebryst', '¼ hvidkål', '1 gulerod', '3 spsk mayonnaise', '2 spsk yoghurt', '4 store tortillas', 'salt'],
 trin:['Steg kyllingen, og skær den i strimler.', 'Riv kål og gulerod, og rør med mayonnaise, yoghurt og salt.', 'Fyld tortillaerne.', 'Rul dem sammen.']},
{id:'n24-f-taboulé',kat:'Billigt & sundt',navn:'Taboulé med persille og citron',foto:'fotos/retter/v4/s-tabbouleh.jpg',tid:20,portioner:4,tags:['billig', 'vegetar'],
 ing:['150 g bulgur', '2 bundter persille', '1 bundt mynte', '3 tomater', '1 agurk', '2 citroner', '3 spsk olie', 'salt'],
 trin:['Kog bulguren, og lad den køle af.', 'Hak persille og mynte fint.', 'Skær tomat og agurk i små tern.', 'Bland det hele med citron, olie og salt.']},
{id:'n24-f-graesk-salat',kat:'Billigt & sundt',navn:'Græsk salat',foto:'',tid:15,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['4 tomater', '1 agurk', '1 rødløg', '1 grøn peberfrugt', '150 g feta', '50 g oliven', '2 spsk olie', '1 tsk oregano'],
 trin:['Skær grøntsagerne i grove stykker.', 'Læg feta og oliven ovenpå.', 'Dryp med olie.', 'Drys oregano over.']},
{id:'n24-f-nicoise',kat:'Billigt & sundt',navn:'Salat med tun, æg og bønner (niçoise)',foto:'',tid:25,portioner:4,tags:[],
 ing:['1 dåse tun', '4 æg', '300 g grønne bønner', '400 g små kartofler', '200 g cherrytomater', '50 g oliven', '1 hjertesalat', '3 spsk olie', '1 spsk eddike', '1 tsk sennep'],
 trin:['Kog kartofler, æg og bønner.', 'Rør olie, eddike og sennep til en dressing.', 'Anret salat, kartofler, bønner, tomater, tun og oliven.', 'Læg æg i både på, og hæld dressingen over.']},
{id:'n24-f-laks-teriyaki-nudler',kat:'Fisk',navn:'Laks med nudler og sesam',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g laks', '250 g nudler', '3 spsk sojasovs', '1 spsk honning', '1 spsk sesamfrø', '200 g sukkerærter'],
 trin:['Kog nudlerne, og kom sukkerærterne i det sidste minut.', 'Steg laksen 3 min. på hver side.', 'Rør soja og honning, og hæld over laksen.', 'Servér på nudlerne med sesam.']},
{id:'n24-f-fish-and-chips',kat:'Fisk',navn:'Paneret fisk med pommes frites i ovn',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g torsk', '1 kg kartofler', '1 æg', '1 dl rasp', '2 spsk olie', '300 g frosne ærter', 'remoulade', 'citron', 'salt'],
 trin:['Tænd ovnen på 220 grader.', 'Skær kartoflerne i stave, vend dem i olie og salt, og bag 30 min.', 'Vend fisken i æg og rasp, og bag den de sidste 15 min.', 'Servér med ærter, remoulade og citron.']},
{id:'n24-f-rejer-kokos',kat:'Fisk',navn:'Rejer i kokoskarry',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['300 g rejer', '1 dåse kokosmælk', '2 spsk rød karrypasta', '1 peberfrugt', '200 g ris', '1 lime', 'koriander'],
 trin:['Kog risene.', 'Varm karrypasta, og rør kokosmælk i.', 'Kom peberfrugt og rejer i, og varm 4 min.', 'Pres lime over, og drys koriander på.']},
{id:'n24-f-omelet-skinke',kat:'Æg & hurtigt',navn:'Omelet med skinke og ost',foto:'fotos/retter/omelet.jpg',tid:15,portioner:4,tags:['hurtig'],
 ing:['4 æg', '2 spsk mælk', '100 g skinke', '50 g revet ost', '1 spsk smør', 'salt', 'peber'],
 trin:['Pisk æg, mælk, salt og peber.', 'Smelt smørret, og hæld æggene på panden.', 'Kom skinke og ost på den ene halvdel.', 'Fold omeletten, når den er næsten fast.']},
{id:'n24-f-aeg-avocado',kat:'Æg & hurtigt',navn:'Rugbrød med æg og avocado',foto:'',tid:10,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['4 æg', '2 avocadoer', '4 skiver rugbrød', '1 citron', 'chiliflager', 'salt'],
 trin:['Kog eller steg æggene.', 'Mos avocado med citron og salt.', 'Smør det på rugbrød.', 'Læg æg ovenpå, og drys chili over.']},
{id:'n24-f-croque',kat:'Æg & hurtigt',navn:'Croque monsieur (ristet brød med skinke og ost)',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['8 skiver toastbrød', '4 skiver skinke', '150 g revet ost', '2 spsk smør', '1 tsk sennep'],
 trin:['Smør brødet med sennep.', 'Læg skinke og ost mellem skiverne.', 'Smør ydersiden med smør.', 'Steg dem på panden 3 min. på hver side.']},
{id:'n24-f-milkshake',kat:'Smoothies',navn:'Jordbær-milkshake',foto:'',tid:5,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['300 g jordbær', '4 dl mælk', '2 kugler vaniljeis'],
 trin:['Blend alle ting.', 'Hæld i glas, og servér med det samme.']},
{id:'n24-f-tiramisu',kat:'Kage & dessert',navn:'Nem tiramisu',foto:'',tid:30,portioner:4,tags:[],
 ing:['250 g mascarpone', '2 dl piskefløde', '3 spsk sukker', '2 dl stærk kaffe', '150 g kammerjunkere eller savoiardi', 'kakao'],
 trin:['Pisk mascarpone, fløde og sukker til en creme.', 'Dyp kagerne kort i kaffen.', 'Læg kager og creme i lag i en form.', 'Drys kakao over, og stil på køl i 4 timer.']},
{id:'n24-f-pannacotta',kat:'Kage & dessert',navn:'Panna cotta med bær',foto:'',tid:20,portioner:4,tags:[],
 ing:['5 dl piskefløde', '75 g sukker', '1 tsk vaniljesukker', '3 blade husblas', '200 g bær'],
 trin:['Læg husblassen i koldt vand.', 'Varm fløde, sukker og vanilje, og rør husblassen i.', 'Hæld i glas, og stil på køl i 4 timer.', 'Kom bær ovenpå.']},
{id:'n24-f-skaerekage',kat:'Bagning & kager',navn:'Nem sandkage',foto:'',tid:60,portioner:4,tags:['billig'],
 ing:['200 g smør', '200 g sukker', '4 æg', '200 g hvedemel', '1 tsk bagepulver', '1 tsk vaniljesukker'],
 trin:['Tænd ovnen på 175 grader.', 'Pisk smør og sukker luftigt.', 'Rør æggene i et ad gangen, og rør mel, bagepulver og vanilje i.', 'Bag i en form i 50 min.']}
]);
Object.assign(CA_PRIS,{"n24-f-spaghetti-carbonara": 26.0, "n24-f-penne-arrabbiata": 12.0, "n24-f-pasta-tun-citron": 20.0, "n24-f-gnocchi-tomat": 26.0, "n24-f-pad-thai": 34.0, "n24-f-stegte-nudler-svin": 26.0, "n24-f-butter-chicken": 36.0, "n24-f-souvlaki": 36.0, "n24-f-moussaka": 40.0, "n24-f-kofta": 32.0, "n24-f-chili-sin-carne": 16.0, "n24-f-groen-karry-groent": 26.0, "n24-f-halloumi-salat": 34.0, "n24-f-falafel-hjemme": 20.0, "n24-f-coleslaw-kylling": 26.0, "n24-f-taboul\u00e9": 16.0, "n24-f-graesk-salat": 30.0, "n24-f-nicoise": 36.0, "n24-f-laks-teriyaki-nudler": 52.0, "n24-f-fish-and-chips": 36.0, "n24-f-rejer-kokos": 40.0, "n24-f-omelet-skinke": 18.0, "n24-f-aeg-avocado": 20.0, "n24-f-croque": 22.0, "n24-f-milkshake": 14.0, "n24-f-tiramisu": 40.0, "n24-f-pannacotta": 26.0, "n24-f-skaerekage": 16.0});
// Version 49
STD_OPSKRIFTER.push(...[
{id:'n24-g-kylling-i-fad-fl',kat:'Kød & fars',navn:'Kylling i fad med fløde og soltørrede tomater',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '100 g soltørrede tomater', '2,5 dl madlavningsfløde', '100 g spinat', '50 g parmesan', '200 g ris', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader, og kog risene.', 'Læg kyllingen i et fad med tomater og spinat.', 'Hæld fløden over, og drys parmesan på.', 'Bag i 30 min.']},
{id:'n24-g-kyllingeschnitzel',kat:'Kød & fars',navn:'Kyllingeschnitzel med kartofler og ærter',foto:'',tid:35,portioner:4,tags:[],
 ing:['4 tynde kyllingebryst', '1 æg', '1 dl rasp', '2 spsk smør', '1 kg kartofler', '300 g frosne ærter', 'citron', 'salt'],
 trin:['Kog kartoflerne.', 'Bank kyllingen tynd, og vend den i æg og rasp med salt.', 'Steg i smør 3–4 min. på hver side.', 'Servér med ærter og citron.']},
{id:'n24-g-wienerschnitzel',kat:'Kød & fars',navn:'Wienerschnitzel med brasede kartofler',foto:'',tid:40,portioner:4,tags:[],
 ing:['4 kalveschnitzler', '1 æg', '1 dl rasp', '50 g smør', '1 kg kartofler', '300 g ærter', 'citron', 'kapers', 'salt'],
 trin:['Kog kartoflerne, skær dem i tern, og steg dem sprøde.', 'Vend kødet i æg og rasp med salt.', 'Steg i smør 2–3 min. på hver side.', 'Servér med citron, kapers og ærter.']},
{id:'n24-g-mørbradbøf',kat:'Kød & fars',navn:'Mørbradbøffer med champignonsovs',foto:'',tid:30,portioner:4,tags:[],
 ing:['1 svinemørbrad', '250 g champignon', '2 dl madlavningsfløde', '1 spsk smør', '1 kg kartofler', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Skær mørbraden i tykke skiver, tryk dem flade, og steg dem i smør 3 min. på hver side.', 'Steg svampene, og hæld fløden ved.', 'Kog sovsen lidt ind, og servér.']},
{id:'n24-g-kalkun-gryde',kat:'Kød & fars',navn:'Kalkungryde med karry og æble',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g kalkunbryst', '1 løg', '1 æble', '2 tsk karry', '2 dl madlavningsfløde', '2 dl bouillon', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Brun kalkunen i stykker.', 'Tilsæt løg, æble og karry.', 'Hæld bouillon og fløde ved, og simr 15 min.']},
{id:'n24-g-hakket-lasagne-sovs',kat:'Kød & fars',navn:'Kødsovs til fryseren (stor portion)',foto:'',tid:60,portioner:4,tags:['billig'],
 ing:['1 kg hakket oksekød', '2 løg', '3 gulerødder', '3 dåser hakkede tomater', '2 spsk tomatpuré', '2 tsk oregano', 'salt', 'peber'],
 trin:['Brun kødet i portioner.', 'Tilsæt løg og revne gulerødder.', 'Kom tomat, puré og oregano i, og simr 40 min.', 'Del i bøtter, og frys det, du ikke bruger nu.']},
{id:'n24-g-frikadellesuppe',kat:'Supper',navn:'Suppe med kød- og melboller',foto:'',tid:90,portioner:4,tags:['billig'],
 ing:['1 kg suppekød', '2 gulerødder', '1 porre', '1 selleri', '300 g hakket svinekød', '1 æg', '3 spsk mel', '50 g smør', '1 dl mel til melboller', '1 dl vand', 'salt'],
 trin:['Kog suppekødet med grøntsager i 1 time.', 'Rør farsen med æg, mel og salt, og kog små kødboller i suppen.', 'Kog smør og vand op, rør mel i, og pisk et æg i. Sæt små melboller af i saltet vand.', 'Kom melbollerne i suppen.']},
{id:'n24-g-hønsekødssuppe',kat:'Supper',navn:'Hønsekødssuppe med grøntsager',foto:'fotos/retter/v3/std-kyllingesuppe.jpg',tid:90,portioner:4,tags:['billig'],
 ing:['1 høne eller 4 kyllingelår', '3 gulerødder', '1 porre', '½ selleri', '2 l vand', '1 laurbærblad', 'salt'],
 trin:['Kog hønen med laurbær og salt i 1 time.', 'Tag kødet op, og pil det af benene.', 'Kog grøntsagerne i suppen i 15 min.', 'Kom kødet tilbage.']},
{id:'n24-g-spinatsuppe',kat:'Supper',navn:'Spinatsuppe med æg',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['450 g frossen spinat', '2 kartofler', '1 løg', '1 l vand', '2 bouillonterninger', '1 dl madlavningsfløde', '4 æg', 'muskatnød', 'salt'],
 trin:['Kog løg og kartofler i vand med bouillon i 15 min.', 'Tilsæt spinaten, og blend.', 'Rør fløde og muskat i.', 'Servér med halverede kogte æg.']},
{id:'n24-g-asparges-suppe',kat:'Supper',navn:'Aspargessuppe',foto:'',tid:25,portioner:4,tags:[],
 ing:['1 glas hvide asparges', '2 spsk smør', '2 spsk mel', '7 dl bouillon', '1 dl fløde', 'persille', 'salt'],
 trin:['Smelt smørret, og rør melet i.', 'Rør aspargesvand og bouillon i lidt ad gangen.', 'Kom asparges i stykker og fløde i.', 'Kog op, og drys persille over.']},
{id:'n24-g-ris-bonner-kylling',kat:'Billigt & sundt',navn:'Kylling, ris og bønner i ét',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['400 g kyllingelår uden ben', '200 g ris', '1 dåse sorte bønner', '1 dåse hakkede tomater', '1 tsk paprika', '1 tsk spidskommen', '4 dl bouillon', 'salt'],
 trin:['Brun kyllingen med krydderierne.', 'Tilsæt ris, tomat og bouillon.', 'Kog under låg i 18 min.', 'Vend bønnerne i, og lad det stå 5 min.']},
{id:'n24-g-kartoffeltortilla',kat:'Billigt & sundt',navn:'Kartoffeltortilla med løg',foto:'fotos/retter/v7/k-spansk-kartoffeltortilla.jpg',tid:35,portioner:4,tags:['billig', 'vegetar'],
 ing:['600 g kartofler', '1 løg', '6 æg', '3 spsk olie', 'salt'],
 trin:['Skær kartofler og løg i tynde skiver, og steg dem bløde i olie i 15 min.', 'Pisk æggene med salt.', 'Hæld æggene over, og steg ved svag varme i 10 min.', 'Vend tortillaen med en tallerken, og steg 3 min. mere.']},
{id:'n24-g-perlebyg-salat',kat:'Billigt & sundt',navn:'Perlebygsalat med grønt og feta',foto:'',tid:40,portioner:4,tags:['billig', 'vegetar'],
 ing:['200 g perlebyg', '1 agurk', '200 g cherrytomater', '100 g feta', '1 rødløg', '1 citron', '2 spsk olie', 'salt'],
 trin:['Kog perlebyggen i 30 min., og lad den køle af.', 'Skær grøntsagerne i tern.', 'Bland med citron, olie og salt.', 'Smuldr feta over.']},
{id:'n24-g-pandekager-fyld',kat:'Billigt & sundt',navn:'Pandekager med fyld af kylling og grønt',foto:'',tid:45,portioner:4,tags:[],
 ing:['1 portion pandekager', '300 g kogt kylling', '1 peberfrugt', '1 løg', '1 dåse hakkede tomater', '100 g revet ost', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Steg løg og peberfrugt, og tilsæt kylling og tomat.', 'Fyld pandekagerne, og rul dem.', 'Læg dem i et fad, drys ost på, og bag i 15 min.']},
{id:'n24-g-havre-pandekager',kat:'Billigt & sundt',navn:'Havrepandekager til morgenmad',foto:'',tid:20,portioner:4,tags:['billig', 'vegetar'],
 ing:['2 dl havregryn', '2 dl mælk', '2 æg', '1 tsk bagepulver', '1 knivspids salt', 'smør til panden'],
 trin:['Blend havregryn, mælk, æg, bagepulver og salt.', 'Lad dejen hvile 5 min.', 'Steg små pandekager i smør.', 'Servér med bær eller syltetøj.']},
{id:'n24-g-ratatouille',kat:'Grønt & vegetar',navn:'Ratatouille med brød',foto:'fotos/retter/v4/s-ratatouille.jpg',tid:50,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 aubergine', '2 squash', '2 peberfrugter', '1 løg', '2 fed hvidløg', '1 dåse hakkede tomater', '2 spsk olie', 'timian', 'salt'],
 trin:['Skær grøntsagerne i tern.', 'Svits løg og hvidløg i olie.', 'Tilsæt alle grøntsager, tomat og timian.', 'Simr i 30 min., og servér med brød.']},
{id:'n24-g-groentsagssuppe-pesto',kat:'Grønt & vegetar',navn:'Grøntsagssuppe med pesto',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['1 porre', '2 gulerødder', '1 squash', '200 g grønne bønner', '1,2 l vand', '2 bouillonterninger', '4 spsk pesto', 'salt'],
 trin:['Skær grøntsagerne i små stykker.', 'Kog dem i vand med bouillon i 15 min.', 'Smag til med salt.', 'Kom en skefuld pesto i hver tallerken.']},
{id:'n24-g-auberginer-ovn',kat:'Grønt & vegetar',navn:'Bagte auberginer med tomat og ost',foto:'',tid:50,portioner:4,tags:['vegetar'],
 ing:['2 auberginer', '1 dåse hakkede tomater', '1 kugle mozzarella', '50 g parmesan', '2 spsk olie', 'basilikum', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Skær auberginerne i skiver, pensl dem med olie, og bag dem 15 min.', 'Læg dem i lag med tomat og mozzarella i et fad.', 'Drys parmesan på, og bag 25 min.']},
{id:'n24-g-makrel-kartofler',kat:'Fisk',navn:'Makrel i tomat med kartofler og løg',foto:'',tid:25,portioner:4,tags:['billig', 'hurtig'],
 ing:['2 dåser makrel i tomat', '800 g kartofler', '1 rødløg', 'purløg', '4 skiver rugbrød'],
 trin:['Kog kartoflerne.', 'Varm makrellen.', 'Skær løget i ringe.', 'Servér med kartofler, rugbrød og purløg.']},
{id:'n24-g-sild-kartofler',kat:'Fisk',navn:'Sild med kartofler og løg',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['1 glas marinerede sild', '600 g små kartofler', '1 rødløg', '1 dl creme fraiche', 'dild', 'rugbrød'],
 trin:['Kog kartoflerne.', 'Skær løget i ringe.', 'Læg sild, kartofler og løg på et fad.', 'Servér med creme fraiche, dild og rugbrød.']},
{id:'n24-g-rejer-avocado-mad',kat:'Fisk',navn:'Rugbrød med rejer og avocado',foto:'',tid:10,portioner:4,tags:['hurtig'],
 ing:['200 g rejer', '1 avocado', '4 skiver rugbrød', '2 spsk mayonnaise', '1 citron', 'dild'],
 trin:['Smør brødet med mayonnaise.', 'Læg avocado i skiver på.', 'Kom rejer ovenpå.', 'Pynt med citron og dild.']},
{id:'n24-g-quesadilla-bonne',kat:'Mexicansk & street food',navn:'Quesadillas med bønner og ost',foto:'',tid:20,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['8 tortillas', '1 dåse kidneybønner', '150 g revet ost', '1 tsk spidskommen', '1 dl salsa'],
 trin:['Mos bønnerne med spidskommen.', 'Smør dem på 4 tortillas, drys ost på, og læg en tortilla ovenpå.', 'Steg dem 2–3 min. på hver side.', 'Skær i trekanter, og servér med salsa.']},
{id:'n24-g-tacos-fisk-kal',kat:'Mexicansk & street food',navn:'Tacos med kylling og majs',foto:'fotos/retter/tacos.jpg',tid:25,portioner:4,tags:[],
 ing:['8 små tortillas', '400 g kyllingebryst', '1 pose tacokrydderi', '1 dåse majs', '1 avocado', '1 dl creme fraiche', 'salat'],
 trin:['Steg kyllingen i strimler med tacokrydderi.', 'Varm majs og tortillas.', 'Fyld tortillaerne med kylling, majs, avocado, salat og creme fraiche.']},
{id:'n24-g-kyllingespyd-ris',kat:'Unges favoritter',navn:'Kyllingespyd med ris og sød chili',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '3 spsk sød chilisovs', '1 spsk sojasovs', '200 g ris', '1 agurk', 'træspyd'],
 trin:['Skær kyllingen i tern, og vend dem i chilisovs og soja.', 'Sæt dem på spyd.', 'Steg dem på panden eller i ovnen ved 220 grader i 15 min.', 'Servér med ris og agurk.']},
{id:'n24-g-hjemmelavet-pommes',kat:'Unges favoritter',navn:'Hjemmelavede pommes frites i ovn',foto:'',tid:45,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 kg kartofler', '2 spsk olie', '1 tsk paprika', 'salt'],
 trin:['Tænd ovnen på 225 grader.', 'Skær kartoflerne i stave, og skyl dem.', 'Tør dem, og vend dem i olie, paprika og salt.', 'Bag i 35–40 min., og vend dem undervejs.']},
{id:'n24-g-smoothie-mango',kat:'Smoothies',navn:'Mango-smoothie',foto:'fotos/retter/v4/sm-tropisk.jpg',tid:5,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['200 g frossen mango', '1 banan', '2 dl yoghurt', '1 dl appelsinjuice'],
 trin:['Blend alt, til det er glat.', 'Servér med det samme.']},
{id:'n24-g-aeblekage-dansk',kat:'Kage & dessert',navn:'Gammeldags æblekage med makroner',foto:'fotos/retter/v4/d-aeblekage.jpg',tid:30,portioner:4,tags:[],
 ing:['1 kg æbler', '3 spsk sukker', '100 g makroner', '3 dl piskefløde', '2 spsk ribsgelé', '50 g smør', '1 dl rasp'],
 trin:['Kog æblerne til mos med sukker.', 'Rist rasp i smør med lidt sukker.', 'Lag æblemos, rasp og knuste makroner i glas.', 'Top med flødeskum og ribsgelé.']},
{id:'n24-g-kringle',kat:'Bagning & kager',navn:'Nem wienerbrødskringle',foto:'',tid:60,portioner:4,tags:[],
 ing:['1 pakke butterdej (rulle)', '100 g marcipan', '50 g smør', '50 g sukker', '1 æg', '2 spsk perlesukker', '50 g mandler'],
 trin:['Tænd ovnen på 200 grader.', 'Rør marcipan, smør og sukker til remonce.', 'Smør det på midten af dejen, og fold siderne ind.', 'Pensl med æg, drys perlesukker og mandler på, og bag i 25 min.']}
]);
Object.assign(CA_PRIS,{"n24-g-kylling-i-fad-fl": 38.0, "n24-g-kyllingeschnitzel": 34.0, "n24-g-wienerschnitzel": 60.0, "n24-g-m\u00f8rbradb\u00f8f": 52.0, "n24-g-kalkun-gryde": 36.0, "n24-g-hakket-lasagne-sovs": 50.0, "n24-g-frikadellesuppe": 30.0, "n24-g-h\u00f8nsek\u00f8dssuppe": 36.0, "n24-g-spinatsuppe": 16.0, "n24-g-asparges-suppe": 22.0, "n24-g-ris-bonner-kylling": 26.0, "n24-g-kartoffeltortilla": 12.0, "n24-g-perlebyg-salat": 18.0, "n24-g-pandekager-fyld": 28.0, "n24-g-havre-pandekager": 8.0, "n24-g-ratatouille": 22.0, "n24-g-groentsagssuppe-pesto": 20.0, "n24-g-auberginer-ovn": 24.0, "n24-g-makrel-kartofler": 18.0, "n24-g-sild-kartofler": 24.0, "n24-g-rejer-avocado-mad": 36.0, "n24-g-quesadilla-bonne": 18.0, "n24-g-tacos-fisk-kal": 30.0, "n24-g-kyllingespyd-ris": 32.0, "n24-g-hjemmelavet-pommes": 10.0, "n24-g-smoothie-mango": 14.0, "n24-g-aeblekage-dansk": 30.0, "n24-g-kringle": 34.0});
// Version 52
STD_OPSKRIFTER.push(...[
{id:'n24-h-kylling-paprika',kat:'Kød & fars',navn:'Kylling i paprikasovs med kartoffelmos',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g kyllingelår uden ben', '1 løg', '2 spsk paprika', '1 dåse hakkede tomater', '1 dl creme fraiche', '1 kg kartofler', '2 dl mælk', '30 g smør', 'salt'],
 trin:['Kog kartoflerne, og mos dem med mælk og smør.', 'Brun kyllingen med løg og paprika.', 'Tilsæt tomat, og simr 20 min.', 'Rør creme fraiche i, og servér på mosen.']},
{id:'n24-h-svinemorbrad-ovn',kat:'Kød & fars',navn:'Mørbrad i ovn med bacon og kartoffelbåde',foto:'',tid:45,portioner:4,tags:[],
 ing:['1 svinemørbrad', '100 g bacon', '1 kg kartofler', '2 spsk olie', '1 tsk timian', '2 dl madlavningsfløde', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Bag kartoffelbåde i olie og salt i 15 min.', 'Vikl bacon om mørbraden, og læg den i fadet.', 'Bag 25 min. mere, og lav sovs af stegesky og fløde.']},
{id:'n24-h-oksesteg-ovn',kat:'Kød & fars',navn:'Grydesteg med rodfrugter',foto:'',tid:120,portioner:4,tags:[],
 ing:['1 kg grydesteg', '3 gulerødder', '2 pastinakker', '2 løg', '4 dl bouillon', '1 spsk mel', '1 dl fløde', '1 kg kartofler', 'salt', 'peber'],
 trin:['Brun stegen på alle sider.', 'Læg den i en gryde med rodfrugter og bouillon, og steg under låg ved 160 grader i 1½ time.', 'Kog kartoflerne.', 'Jævn skyen med mel og fløde til sovs.']},
{id:'n24-h-hakket-kod-ris-fad',kat:'Kød & fars',navn:'Ovnret med hakket kød, ris og tomat',foto:'',tid:50,portioner:4,tags:['billig'],
 ing:['400 g hakket oksekød', '200 g ris', '1 dåse hakkede tomater', '1 løg', '1 peberfrugt', '4 dl bouillon', '100 g revet ost', '1 tsk oregano', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Brun kødet med løg og peberfrugt.', 'Bland med rå ris, tomat, bouillon og oregano i et fad.', 'Dæk med folie, bag i 30 min., drys ost på, og bag 10 min. uden folie.']},
{id:'n24-h-kotelet-ovn',kat:'Kød & fars',navn:'Koteletter i fad med flødekartofler',foto:'',tid:70,portioner:4,tags:[],
 ing:['4 svinekoteletter', '1 kg kartofler', '3 dl madlavningsfløde', '1 fed hvidløg', '1 løg', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Læg kartofler og løg i tynde skiver i et fad med fløde, hvidløg, salt og peber, og bag i 30 min.', 'Brun koteletterne kort på panden.', 'Læg dem ovenpå kartoflerne, og bag 20 min. mere.']},
{id:'n24-h-kylling-citron',kat:'Kød & fars',navn:'Citronkylling med kartofler og grønne bønner',foto:'',tid:50,portioner:4,tags:[],
 ing:['1 hel kylling i stykker eller 8 lår', '2 citroner', '3 fed hvidløg', '1 kg små kartofler', '300 g grønne bønner', '2 spsk olie', '1 tsk timian', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Læg kylling og kartofler i et fad med citronbåde, hvidløg, olie, timian og salt.', 'Bag i 40 min.', 'Kog bønnerne, og servér til.']},
{id:'n24-h-boller-i-tomat',kat:'Danske klassikere',navn:'Frikadeller i tomatsovs med pasta',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['500 g hakket svinekød', '1 æg', '3 spsk havregryn', '1 løg', '1 dåse hakkede tomater', '1 dl fløde', '300 g pasta', 'salt'],
 trin:['Rør farsen, og form små frikadeller.', 'Brun dem på panden.', 'Tilsæt tomat og fløde, og simr 15 min.', 'Servér med pasta.']},
{id:'n24-h-skipperlabskovs-billig',kat:'Danske klassikere',navn:'Billig skipperlabskovs med oksekød i tern',foto:'',tid:90,portioner:4,tags:['billig'],
 ing:['500 g oksekød i tern', '1 kg kartofler', '2 løg', '2 laurbærblade', '10 peberkorn', '1 l vand', 'purløg', 'rødbeder', 'salt'],
 trin:['Brun kødet med løg.', 'Kog med vand, laurbær og peber i 1 time.', 'Kom kartofler i tern i, og kog til de går i stykker.', 'Smag til, og servér med purløg og rødbeder.']},
{id:'n24-h-stegt-rodspaette',kat:'Danske klassikere',navn:'Stegt rødspætte med persillekartofler',foto:'fotos/retter/v9/d-roedspaette.jpg',tid:30,portioner:4,tags:[],
 ing:['4 rødspættefileter', '3 spsk rugmel', '3 spsk smør', '1 kg små kartofler', '1 bundt persille', 'citron', 'salt'],
 trin:['Kog kartoflerne, og vend dem i smør og persille.', 'Vend fisken i rugmel med salt.', 'Steg den i smør 3 min. på hver side.', 'Servér med citron og remoulade.']},
{id:'n24-h-tomatsuppe-ris',kat:'Supper',navn:'Tomatsuppe med ris og æg',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['2 dåser hakkede tomater', '1 løg', '75 g ris', '1 l vand', '2 bouillonterninger', '4 æg', 'salt'],
 trin:['Svits løget, og tilsæt tomat, vand og bouillon.', 'Kog i 10 min., og blend.', 'Kom risene i, og kog 15 min.', 'Servér med halverede kogte æg.']},
{id:'n24-h-champignonsuppe-billig',kat:'Supper',navn:'Billig champignonsuppe',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['400 g champignon', '1 løg', '2 spsk smør', '2 spsk mel', '1 l bouillon', '1 dl mælk', 'salt', 'peber'],
 trin:['Steg svampe og løg i smør.', 'Drys mel over, og rør bouillon i.', 'Kog 10 min.', 'Rør mælk i, og smag til.']},
{id:'n24-h-gule-aerter-vegetar',kat:'Supper',navn:'Gule ærter uden kød',foto:'',tid:90,portioner:4,tags:['billig', 'vegetar'],
 ing:['500 g gule ærter', '2 gulerødder', '1 porre', '1 løg', '1 selleri', '2 l vand', '1 tsk timian', '2 bouillonterninger', 'salt'],
 trin:['Kog ærterne i vand i 1 time, og skum.', 'Kom grøntsager, timian og bouillon i.', 'Kog 30 min. mere.', 'Smag til, og servér med rugbrød og sennep.']},
{id:'n24-h-kyllingesuppe-karry',kat:'Supper',navn:'Karrysuppe med kylling og æble',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g kyllingebryst', '1 løg', '1 æble', '2 tsk karry', '1 l bouillon', '1 dl madlavningsfløde', '75 g ris', 'salt'],
 trin:['Svits løg, æble og karry.', 'Tilsæt bouillon og ris, og kog 10 min.', 'Kom kylling i små stykker i, og kog 8 min.', 'Rør fløden i.']},
{id:'n24-h-rosenkaal-ovn',kat:'Grønt & vegetar',navn:'Bagte rosenkål med bacon og kartofler',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g rosenkål', '100 g bacon', '800 g små kartofler', '2 spsk olie', 'salt', 'peber'],
 trin:['Tænd ovnen på 220 grader.', 'Halver rosenkål og kartofler, og vend dem i olie og salt.', 'Bag i 20 min., kom bacon i stykker på, og bag 10 min. mere.']},
{id:'n24-h-pastinak-suppe',kat:'Grønt & vegetar',navn:'Pastinak- og æblesuppe',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['600 g pastinakker', '1 æble', '1 løg', '1 l grøntsagsbouillon', '1 dl madlavningsfløde', 'salt', 'peber'],
 trin:['Skær pastinakker, æble og løg i stykker.', 'Kog dem i bouillon i 20 min.', 'Blend suppen.', 'Rør fløden i, og smag til.']},
{id:'n24-h-groent-boller',kat:'Grønt & vegetar',navn:'Grøntsagsboller i tomatsovs',foto:'',tid:45,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 dåse kikærter', '1 gulerod', '1 løg', '1 æg', '1 dl havregryn', '1 dåse hakkede tomater', '300 g pasta', '1 spsk olie', 'salt'],
 trin:['Blend kikærter, gulerod, løg, æg, havregryn og salt.', 'Form små boller, og steg dem i olie.', 'Tilsæt tomat, og simr 10 min.', 'Servér med pasta.']},
{id:'n24-h-kartoffelmos-ovn',kat:'Grønt & vegetar',navn:'Shepherd\'s pie med linser',foto:'',tid:60,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g grønne linser', '1 løg', '2 gulerødder', '1 dåse hakkede tomater', '1 kg kartofler', '2 dl mælk', '50 g revet ost', 'salt'],
 trin:['Kog linserne i 20 min.', 'Svits løg og gulerødder, og tilsæt tomat og linser.', 'Kog kartoflerne, og mos dem med mælk.', 'Kom linser i et fad, mos ovenpå og ost, og bag ved 200 grader i 20 min.']},
{id:'n24-h-pasta-pesto-groent',kat:'Pasta & nudler',navn:'Pasta med pesto og grønne grøntsager',foto:'',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['300 g pasta', '1 broccoli', '200 g frosne ærter', '4 spsk pesto', '30 g parmesan', 'salt'],
 trin:['Kog pastaen, og kom broccoli og ærter i de sidste 3 min.', 'Hæld vandet fra.', 'Vend pesto i.', 'Drys parmesan over.']},
{id:'n24-h-lasagne-kylling',kat:'Pasta & nudler',navn:'Kyllingelasagne med spinat',foto:'',tid:70,portioner:4,tags:[],
 ing:['12 lasagneplader', '400 g kyllingebryst', '300 g frossen spinat', '1 dåse hakkede tomater', '3 dl mælk', '2 spsk smør', '2 spsk mel', '150 g revet ost', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Steg kyllingen i små stykker, og tilsæt tomat og spinat.', 'Lav hvid sovs af smør, mel og mælk.', 'Læg i lag, drys ost på, og bag i 40 min.']},
{id:'n24-h-pasta-laks-fl',kat:'Pasta & nudler',navn:'Pasta med laks i flødesovs',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g pasta', '250 g laks', '2 dl madlavningsfløde', '1 citron', '100 g spinat', 'dild', 'salt'],
 trin:['Kog pastaen.', 'Steg laksen i stykker.', 'Hæld fløde, citronsaft og spinat ved.', 'Vend pastaen i, og drys dild over.']},
{id:'n24-h-ris-nudler-groent',kat:'Wok',navn:'Risnudler med grøntsager og peanutsovs',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['200 g risnudler', '1 pose wokgrøntsager', '3 spsk peanutbutter', '3 spsk sojasovs', '1 lime', '1 spsk olie'],
 trin:['Læg nudlerne i blød.', 'Steg grøntsagerne.', 'Rør peanutbutter, soja, limesaft og lidt vand til en sovs.', 'Vend nudler og sovs i.']},
{id:'n24-h-kyllingewok-ingefaer',kat:'Wok',navn:'Kylling med ingefær og forårsløg',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g kyllingebryst', '1 stk ingefær', '1 bundt forårsløg', '3 spsk sojasovs', '1 spsk honning', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kyllingen i strimler ved høj varme.', 'Tilsæt revet ingefær og forårsløg.', 'Vend soja og honning i.']},
{id:'n24-h-laks-kartofler-dild',kat:'Fisk',navn:'Laks med dildkartofler og agurk',foto:'',tid:30,portioner:4,tags:[],
 ing:['400 g laks', '1 kg små kartofler', '1 bundt dild', '2 dl creme fraiche', '1 agurk', '1 citron', 'salt'],
 trin:['Kog kartoflerne.', 'Steg eller bag laksen i 12 min.', 'Rør creme fraiche med dild, citron og salt, og vend kartoflerne i.', 'Servér med agurk.']},
{id:'n24-h-torsk-pesto',kat:'Fisk',navn:'Torsk med pesto og tomater i ovn',foto:'',tid:25,portioner:4,tags:[],
 ing:['500 g torsk', '3 spsk pesto', '300 g cherrytomater', '200 g ris', 'salt'],
 trin:['Tænd ovnen på 200 grader, og kog risene.', 'Læg fisken i et fad, og smør pesto på.', 'Kom tomaterne omkring.', 'Bag i 15–18 min.']},
{id:'n24-h-fiskeboller-karry',kat:'Fisk',navn:'Fiskeboller i karry',foto:'',tid:20,portioner:4,tags:['billig', 'hurtig'],
 ing:['1 dåse fiskeboller', '1 løg', '2 tsk karry', '2 spsk smør', '2 spsk mel', '4 dl mælk', '200 g ris'],
 trin:['Kog risene.', 'Svits løg og karry i smør, og rør melet i.', 'Rør mælk og lage fra fiskebollerne i.', 'Kom fiskebollerne i, og varm igennem.']},
{id:'n24-h-quesadilla-kylling-ost',kat:'Mexicansk & street food',navn:'Kylling-wraps med ost i ovn',foto:'',tid:30,portioner:4,tags:[],
 ing:['8 tortillas', '400 g kyllingebryst', '1 pose tacokrydderi', '1 dåse hakkede tomater', '150 g revet ost', '1 dl creme fraiche'],
 trin:['Tænd ovnen på 200 grader.', 'Steg kyllingen med tacokrydderi, og tilsæt tomat.', 'Rul fyldet ind i tortillaerne, og læg dem i et fad.', 'Drys ost på, bag i 15 min., og servér med creme fraiche.']},
{id:'n24-h-pandekagerulle',kat:'Unges favoritter',navn:'Pandekageruller med skinke og ost',foto:'',tid:40,portioner:4,tags:[],
 ing:['1 portion pandekager', '8 skiver skinke', '150 g revet ost', '1 dl creme fraiche'],
 trin:['Tænd ovnen på 200 grader.', 'Læg skinke og ost på hver pandekage, og rul dem sammen.', 'Læg dem i et fad, og kom creme fraiche og resten af osten over.', 'Bag i 15 min.']},
{id:'n24-h-chokoladekugler',kat:'Kage & dessert',navn:'Kokoskugler med dadler (uden sukker)',foto:'',tid:15,portioner:4,tags:['vegetar'],
 ing:['200 g dadler', '100 g havregryn', '2 spsk kakao', '50 g kokosmel', '2 spsk vand'],
 trin:['Blend dadler, havregryn, kakao og vand.', 'Form små kugler.', 'Rul dem i kokos.', 'Stil på køl.']}
]);
Object.assign(CA_PRIS,{"n24-h-kylling-paprika": 32.0, "n24-h-svinemorbrad-ovn": 56.0, "n24-h-oksesteg-ovn": 70.0, "n24-h-hakket-kod-ris-fad": 28.0, "n24-h-kotelet-ovn": 44.0, "n24-h-kylling-citron": 34.0, "n24-h-boller-i-tomat": 26.0, "n24-h-skipperlabskovs-billig": 36.0, "n24-h-stegt-rodspaette": 48.0, "n24-h-tomatsuppe-ris": 12.0, "n24-h-champignonsuppe-billig": 16.0, "n24-h-gule-aerter-vegetar": 14.0, "n24-h-kyllingesuppe-karry": 24.0, "n24-h-rosenkaal-ovn": 24.0, "n24-h-pastinak-suppe": 18.0, "n24-h-groent-boller": 16.0, "n24-h-kartoffelmos-ovn": 20.0, "n24-h-pasta-pesto-groent": 22.0, "n24-h-lasagne-kylling": 40.0, "n24-h-pasta-laks-fl": 44.0, "n24-h-ris-nudler-groent": 22.0, "n24-h-kyllingewok-ingefaer": 30.0, "n24-h-laks-kartofler-dild": 52.0, "n24-h-torsk-pesto": 48.0, "n24-h-fiskeboller-karry": 20.0, "n24-h-quesadilla-kylling-ost": 30.0, "n24-h-pandekagerulle": 22.0, "n24-h-chokoladekugler": 20.0});
// Version 53
STD_OPSKRIFTER.push(...[
{id:'n24-i-kylling-ovn-groent',kat:'Kød & fars',navn:'Kyllingebryst i ovn med squash og tomat',foto:'',tid:35,portioner:4,tags:[],
 ing:['4 kyllingebryst', '2 squash', '300 g cherrytomater', '1 rødløg', '2 spsk olie', '1 tsk oregano', '200 g bulgur', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Skær grøntsagerne, og vend dem i olie, oregano og salt i et fad.', 'Læg kyllingen ovenpå, krydr, og bag i 25 min.', 'Kog bulguren, og servér til.']},
{id:'n24-i-hakkebof-bearnaise',kat:'Kød & fars',navn:'Hakkebøf med bearnaise og pommes frites',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '600 g frosne pommes frites', '1 pakke bearnaisesovs', '1 hjertesalat', 'salt', 'peber'],
 trin:['Bag pommes frites efter pakken.', 'Form 4 bøffer, og steg dem 3–4 min. på hver side.', 'Lav bearnaisesovsen efter pakken.', 'Servér med salat.']},
{id:'n24-i-svinekod-sursod',kat:'Kød & fars',navn:'Sursød svinekød med ris',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['400 g svinekød i tern', '1 peberfrugt', '1 løg', '1 dåse ananas', '3 spsk ketchup', '2 spsk eddike', '2 spsk sojasovs', '1 spsk maizena', '200 g ris'],
 trin:['Kog risene.', 'Steg kødet, og tilsæt løg og peberfrugt.', 'Rør ketchup, eddike, soja, ananassaft og maizena, og hæld over.', 'Kom ananas i, og kog til sovsen er tyk.']},
{id:'n24-i-kalvefrikasse',kat:'Kød & fars',navn:'Kalvefrikassé med grøntsager',foto:'',tid:90,portioner:4,tags:[],
 ing:['600 g kalvekød i tern', '3 gulerødder', '1 porre', '200 g ærter', '2 spsk smør', '2 spsk mel', '1 dl fløde', '1 kg kartofler', 'salt'],
 trin:['Kog kødet i saltet vand i 1 time.', 'Kom gulerødder og porre i, og kog 15 min.', 'Lav sovs af smør, mel, 5 dl kogevand og fløde.', 'Kom kød, grønt og ærter i sovsen, og servér med kartofler.']},
{id:'n24-i-kyllingeburger-ovn',kat:'Kød & fars',navn:'Kyllingebøffer i ovn med kartoffelsalat',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g hakket kylling', '1 æg', '3 spsk rasp', '1 løg', '800 g kartofler', '1 dl creme fraiche', 'purløg', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Rør farsen, form 8 bøffer, og bag dem i 20 min.', 'Kog kartoflerne, og vend dem kolde med creme fraiche og purløg.', 'Servér sammen.']},
{id:'n24-i-poelseret',kat:'Danske klassikere',navn:'Pølseret med kartofler og løg',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['6 pølser', '800 g kogte kartofler', '2 løg', '1 tsk paprika', '2 dl madlavningsfløde', '1 spsk smør', 'salt'],
 trin:['Skær pølser og kartofler i stykker.', 'Steg løg og pølser i smør.', 'Tilsæt kartofler og paprika.', 'Hæld fløden ved, og kog op.']},
{id:'n24-i-hvidkaalsrouletter',kat:'Danske klassikere',navn:'Hvidkålsrouletter (kålruller med fars)',foto:'',tid:90,portioner:4,tags:['billig'],
 ing:['1 hvidkål', '500 g hakket svinekød', '1 æg', '3 spsk mel', '1 løg', '4 dl bouillon', '2 spsk smør', '1 kg kartofler', 'salt', 'peber'],
 trin:['Skold kålbladene.', 'Rør farsen med æg, mel, løg, salt og peber, og rul den ind i bladene.', 'Brun rullerne i smør, hæld bouillon ved, og simr under låg i 45 min.', 'Jævn sovsen, og servér med kartofler.']},
{id:'n24-i-gammeldags-kotelet',kat:'Danske klassikere',navn:'Paneret kotelet med ærter og kartofler',foto:'',tid:35,portioner:4,tags:[],
 ing:['4 svinekoteletter', '1 æg', '1 dl rasp', '2 spsk smør', '300 g ærter', '1 kg kartofler', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Vend koteletterne i æg og rasp med salt og peber.', 'Steg i smør 5 min. på hver side.', 'Servér med ærter og smeltet smør.']},
{id:'n24-i-sylteagurk-sild',kat:'Danske klassikere',navn:'Smørrebrød med leverpostej og rødbeder',foto:'',tid:10,portioner:4,tags:['billig', 'hurtig'],
 ing:['8 skiver rugbrød', '250 g leverpostej', '1 glas rødbeder', '1 agurk', 'smør'],
 trin:['Smør rugbrødet.', 'Læg leverpostej på.', 'Pynt med rødbeder og agurk.']},
{id:'n24-i-tomatsuppe-boller',kat:'Supper',navn:'Klar suppe med kødboller og grønt',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['300 g hakket svinekød', '1 æg', '2 spsk mel', '3 gulerødder', '1 porre', '1,5 l vand', '3 bouillonterninger', 'persille', 'salt'],
 trin:['Kog vand med bouillon.', 'Rør farsen med æg, mel og salt, og sæt små boller af i suppen.', 'Kom grøntsager i, og kog 15 min.', 'Drys persille over.']},
{id:'n24-i-kartoffel-leek',kat:'Supper',navn:'Kartoffel-porresuppe med bacon og brød',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['800 g kartofler', '2 porrer', '1,2 l vand', '2 bouillonterninger', '1 dl madlavningsfløde', '100 g bacon', '4 skiver brød'],
 trin:['Kog kartofler og porre i vand med bouillon i 20 min.', 'Blend, og rør fløden i.', 'Steg bacon sprødt.', 'Servér med bacon og ristet brød.']},
{id:'n24-i-blomkaalsuppe',kat:'Supper',navn:'Blomkålssuppe med karry',foto:'fotos/retter/v4/s-blomkaalssuppe.jpg',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 blomkål', '1 løg', '1 tsk karry', '1 l vand', '2 bouillonterninger', '1 dl mælk', 'salt'],
 trin:['Svits løg og karry.', 'Tilsæt blomkål, vand og bouillon, og kog 15 min.', 'Blend.', 'Rør mælken i, og smag til.']},
{id:'n24-i-borsjtj',kat:'Supper',navn:'Rødbedesuppe med creme fraiche',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['500 g rødbeder', '2 kartofler', '1 løg', '1 gulerod', '¼ hvidkål', '1,2 l bouillon', '1 spsk eddike', '1 dl creme fraiche', 'dild'],
 trin:['Riv rødbeder og gulerod, og skær resten i stykker.', 'Kog alt i bouillon i 30 min.', 'Smag til med eddike og salt.', 'Servér med creme fraiche og dild.']},
{id:'n24-i-hummus-groent',kat:'Billigt & sundt',navn:'Hjemmelavet hummus med grøntsagsstænger',foto:'',tid:15,portioner:4,tags:['vegetar', 'hurtig', 'billig'],
 ing:['1 dåse kikærter', '2 spsk tahin', '1 citron', '1 fed hvidløg', '2 spsk olie', '2 gulerødder', '1 agurk', '1 peberfrugt', 'salt'],
 trin:['Blend kikærter, tahin, citron, hvidløg, olie, salt og lidt vand glat.', 'Skær grøntsagerne i stave.', 'Servér hummus med grøntsager og brød.']},
{id:'n24-i-rugbrod-avocado-aeg',kat:'Billigt & sundt',navn:'Rugbrød med æg, tomat og karse',foto:'',tid:10,portioner:4,tags:['vegetar', 'hurtig', 'billig'],
 ing:['4 æg', '2 tomater', '8 skiver rugbrød', 'karse', 'salt', 'peber'],
 trin:['Kog æggene i 9 min.', 'Læg tomat og æg i skiver på rugbrødet.', 'Drys karse, salt og peber over.']},
{id:'n24-i-linsesalat-varm',kat:'Billigt & sundt',navn:'Lun linsesalat med ovnbagte gulerødder',foto:'',tid:40,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g grønne linser', '500 g gulerødder', '1 rødløg', '100 g feta', '2 spsk olie', '1 spsk eddike', 'salt'],
 trin:['Bag gulerødder i stave med olie ved 220 grader i 25 min.', 'Kog linserne i 20 min.', 'Vend linser med løg, eddike og salt.', 'Kom gulerødder og feta ovenpå.']},
{id:'n24-i-kyllingesalat-sand',kat:'Billigt & sundt',navn:'Kyllingesalat i sandwich',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['300 g kogt kylling', '3 spsk mayonnaise', '1 æble', '1 stang selleri', '8 skiver groft brød', 'salat'],
 trin:['Skær kylling, æble og selleri i små tern.', 'Rør med mayonnaise og salt.', 'Kom salat og kyllingesalat på brødet.']},
{id:'n24-i-groentsagspande',kat:'Grønt & vegetar',navn:'Grøntsagspande med æg og kartofler',foto:'',tid:25,portioner:4,tags:['vegetar', 'billig'],
 ing:['600 g kogte kartofler', '1 peberfrugt', '1 squash', '1 løg', '4 æg', '1 spsk olie', 'salt', 'peber'],
 trin:['Steg kartofler og grøntsager i tern i olie.', 'Lav 4 huller, og slå æggene ud.', 'Læg låg på, og steg 5 min.', 'Krydr med salt og peber.']},
{id:'n24-i-spinat-dhal',kat:'Grønt & vegetar',navn:'Linser med spinat og kokos',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g røde linser', '200 g spinat', '1 løg', '1 dåse kokosmælk', '2 tsk karry', '200 g ris', 'salt'],
 trin:['Kog risene.', 'Svits løg og karry.', 'Tilsæt linser, kokosmælk og 4 dl vand, og kog 15 min.', 'Rør spinaten i.']},
{id:'n24-i-svampe-pasta',kat:'Pasta & nudler',navn:'Pasta med svampe og fløde',foto:'',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['300 g pasta', '300 g champignon', '1 fed hvidløg', '2 dl madlavningsfløde', '30 g parmesan', 'persille', 'salt'],
 trin:['Kog pastaen.', 'Steg svampene med hvidløg.', 'Hæld fløden ved, og kog op.', 'Vend pasta og parmesan i, og drys persille over.']},
{id:'n24-i-pasta-polser',kat:'Pasta & nudler',navn:'Pasta med pølser og tomat',foto:'',tid:20,portioner:4,tags:['billig', 'hurtig'],
 ing:['300 g pasta', '4 pølser', '1 dåse hakkede tomater', '1 løg', '1 tsk oregano', 'salt'],
 trin:['Kog pastaen.', 'Steg pølser i skiver og løg.', 'Tilsæt tomat og oregano, og kog 5 min.', 'Vend pastaen i.']},
{id:'n24-i-nudler-svin-kaal',kat:'Wok',navn:'Svinekød med broccoli og østerssovs',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g svinekød i strimler', '1 broccoli', '3 spsk østerssovs', '1 spsk sojasovs', '1 fed hvidløg', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kødet ved høj varme.', 'Tilsæt broccoli og hvidløg, og steg 4 min.', 'Vend østerssovs og soja i.']},
{id:'n24-i-laks-ris-broccoli',kat:'Fisk',navn:'Laks med ris og broccoli',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g laks', '200 g ris', '1 broccoli', '1 citron', '1 spsk smør', 'salt'],
 trin:['Kog risene og broccolien.', 'Steg laksen i smør 3–4 min. på hver side.', 'Pres citron over.', 'Servér sammen.']},
{id:'n24-i-rejer-rugbrod-aeg',kat:'Fisk',navn:'Æg og rejer på rugbrød',foto:'',tid:10,portioner:4,tags:['hurtig'],
 ing:['4 æg', '200 g rejer', '8 skiver rugbrød', '2 spsk mayonnaise', 'citron', 'dild'],
 trin:['Kog æggene i 9 min.', 'Smør brødet med mayonnaise.', 'Læg æg og rejer på.', 'Pynt med citron og dild.']},
{id:'n24-i-tun-kartofler',kat:'Fisk',navn:'Bagte kartofler med tunsalat',foto:'',tid:60,portioner:4,tags:['billig'],
 ing:['4 bagekartofler', '1 dåse tun', '3 spsk mayonnaise', '1 dåse majs', '1 rødløg', 'salt'],
 trin:['Bag kartoflerne ved 200 grader i 50 min.', 'Rør tun, mayonnaise, majs og hakket løg.', 'Flæk kartoflerne.', 'Fyld med tunsalat.']},
{id:'n24-i-fajitas',kat:'Mexicansk & street food',navn:'Kyllinge-fajitas',foto:'',tid:25,portioner:4,tags:[],
 ing:['8 tortillas', '400 g kyllingebryst', '2 peberfrugter', '1 løg', '1 tsk paprika', '1 tsk spidskommen', '1 dl creme fraiche', '1 dl salsa', '1 spsk olie'],
 trin:['Skær kylling, peberfrugt og løg i strimler.', 'Steg det hele med krydderier i olie.', 'Varm tortillaerne.', 'Fyld dem med kylling, creme fraiche og salsa.']},
{id:'n24-i-mini-pizza',kat:'Unges favoritter',navn:'Mini-pizzaer på pitabrød',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['4 pitabrød', '1 dl tomatsovs', '150 g revet mozzarella', '100 g skinke', '1 tsk oregano'],
 trin:['Tænd ovnen på 225 grader.', 'Smør tomatsovs på pitabrødene.', 'Kom skinke, ost og oregano på.', 'Bag i 8 min.']},
{id:'n24-i-pandekager-amerik',kat:'Unges favoritter',navn:'Amerikanske pandekager med bær',foto:'fotos/retter/v4/b-amerikanske.jpg',tid:20,portioner:4,tags:['vegetar'],
 ing:['250 g hvedemel', '2 tsk bagepulver', '2 spsk sukker', '2 æg', '3 dl mælk', '2 spsk smeltet smør', 'bær', 'sirup'],
 trin:['Bland mel, bagepulver og sukker.', 'Pisk æg, mælk og smør i.', 'Steg små tykke pandekager på panden.', 'Servér med bær og sirup.']},
{id:'n24-i-chiagrød',kat:'Ris, korn & grød',navn:'Chiagrød med bær',foto:'',tid:5,portioner:4,tags:['vegetar'],
 ing:['4 spsk chiafrø', '3 dl mælk', '1 tsk vaniljesukker', '150 g bær'],
 trin:['Rør chiafrø, mælk og vanilje sammen.', 'Stil på køl natten over.', 'Kom bær ovenpå.']},
{id:'n24-i-jordbaerkage',kat:'Kage & dessert',navn:'Jordbærlagkage',foto:'',tid:40,portioner:4,tags:[],
 ing:['1 lagkagebund (3 lag)', '500 g jordbær', '4 dl piskefløde', '2 dl vaniljecreme', '2 spsk sukker'],
 trin:['Pisk fløden.', 'Rør halvdelen af fløden i vaniljecremen.', 'Læg bunde, creme og skivede jordbær i lag.', 'Pynt med flødeskum og jordbær.']}
]);
Object.assign(CA_PRIS,{"n24-i-kylling-ovn-groent": 34.0, "n24-i-hakkebof-bearnaise": 46.0, "n24-i-svinekod-sursod": 28.0, "n24-i-kalvefrikasse": 56.0, "n24-i-kyllingeburger-ovn": 30.0, "n24-i-poelseret": 20.0, "n24-i-hvidkaalsrouletter": 28.0, "n24-i-gammeldags-kotelet": 36.0, "n24-i-sylteagurk-sild": 14.0, "n24-i-tomatsuppe-boller": 24.0, "n24-i-kartoffel-leek": 20.0, "n24-i-blomkaalsuppe": 14.0, "n24-i-borsjtj": 18.0, "n24-i-hummus-groent": 16.0, "n24-i-rugbrod-avocado-aeg": 14.0, "n24-i-linsesalat-varm": 16.0, "n24-i-kyllingesalat-sand": 26.0, "n24-i-groentsagspande": 16.0, "n24-i-spinat-dhal": 16.0, "n24-i-svampe-pasta": 22.0, "n24-i-pasta-polser": 18.0, "n24-i-nudler-svin-kaal": 32.0, "n24-i-laks-ris-broccoli": 48.0, "n24-i-rejer-rugbrod-aeg": 30.0, "n24-i-tun-kartofler": 20.0, "n24-i-fajitas": 34.0, "n24-i-mini-pizza": 20.0, "n24-i-pandekager-amerik": 16.0, "n24-i-chiagr\u00f8d": 16.0, "n24-i-jordbaerkage": 40.0});
// Version 54
STD_OPSKRIFTER.push(...[
{id:'n24-j-kylling-fl-pasta',kat:'Pasta & nudler',navn:'Kylling i flødesovs med tagliatelle',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g tagliatelle', '400 g kyllingebryst', '250 g champignon', '2,5 dl madlavningsfløde', '1 fed hvidløg', '30 g parmesan', 'salt', 'peber'],
 trin:['Kog pastaen.', 'Steg kylling og svampe med hvidløg.', 'Hæld fløden ved, og kog op.', 'Vend pastaen i, og drys parmesan over.']},
{id:'n24-j-spaghetti-kodboller',kat:'Pasta & nudler',navn:'Spaghetti med kødboller og basilikum',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['400 g hakket oksekød', '1 æg', '3 spsk rasp', '2 dåser hakkede tomater', '1 løg', '300 g spaghetti', 'basilikum', 'salt'],
 trin:['Form små kødboller af kød, æg, rasp og salt.', 'Brun dem, og tilsæt løg og tomat.', 'Simr 20 min.', 'Servér på spaghetti med basilikum.']},
{id:'n24-j-pasta-broccoli-ost',kat:'Pasta & nudler',navn:'Pasta med broccoli og ostesovs',foto:'',tid:25,portioner:4,tags:['vegetar', 'billig'],
 ing:['300 g pasta', '1 broccoli', '2 spsk smør', '2 spsk mel', '4 dl mælk', '100 g revet ost', 'salt'],
 trin:['Kog pastaen og broccolien.', 'Lav ostesovs af smør, mel, mælk og ost.', 'Vend pasta og broccoli i sovsen.']},
{id:'n24-j-orzo-kylling',kat:'Pasta & nudler',navn:'Orzo med kylling og spinat',foto:'',tid:25,portioner:4,tags:[],
 ing:['250 g orzo (risnudler-pasta)', '300 g kyllingebryst', '100 g spinat', '1 citron', '1 dl madlavningsfløde', '30 g parmesan', 'salt'],
 trin:['Kog orzoen.', 'Steg kyllingen i små stykker.', 'Tilsæt spinat, fløde og citron.', 'Vend orzo og parmesan i.']},
{id:'n24-j-kyllingelaar-bbq',kat:'Kød & fars',navn:'Barbecue-kyllingelår med majskolber',foto:'',tid:50,portioner:4,tags:[],
 ing:['8 kyllingeunderlår', '2 dl barbecuesovs', '4 majskolber', '1 kg kartofler', '2 spsk smør', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Vend lårene i barbecuesovs, og bag dem 40 min.', 'Kog majs og kartofler.', 'Servér med smør.']},
{id:'n24-j-oksekod-broccoli',kat:'Wok',navn:'Oksekød med broccoli og ris',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g oksekød i strimler', '1 broccoli', '3 spsk sojasovs', '1 spsk østerssovs', '1 tsk maizena', '1 fed hvidløg', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kødet hurtigt ved høj varme.', 'Tilsæt broccoli og hvidløg.', 'Rør soja, østerssovs og maizena i lidt vand, og hæld over.']},
{id:'n24-j-kylling-teriyaki',kat:'Wok',navn:'Teriyaki-kylling med ris og gulerod',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g kyllingelår uden ben', '4 spsk sojasovs', '2 spsk honning', '1 tsk revet ingefær', '2 gulerødder', '200 g ris', '1 spsk sesamfrø'],
 trin:['Kog risene.', 'Steg kyllingen i stykker.', 'Tilsæt soja, honning og ingefær, og kog ind.', 'Servér med revne gulerødder og sesam.']},
{id:'n24-j-ris-aeg-kylling',kat:'Wok',navn:'Stegte ris med kylling og grøntsager',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['200 g kogte ris', '300 g kyllingebryst', '1 pose frosne grøntsager', '2 æg', '3 spsk sojasovs', '1 spsk olie'],
 trin:['Steg kyllingen i stykker.', 'Tilsæt grøntsager.', 'Rør æggene i.', 'Vend ris og soja i, og steg 3 min.']},
{id:'n24-j-hakkebof-svampe',kat:'Kød & fars',navn:'Hakkebøf med champignonsovs og ris',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '250 g champignon', '2 dl madlavningsfløde', '200 g ris', '1 spsk smør', 'salt', 'peber'],
 trin:['Kog risene.', 'Form og steg 4 bøffer.', 'Steg svampene, og hæld fløden ved.', 'Servér bøfferne med sovs og ris.']},
{id:'n24-j-kyllingeboller-sod',kat:'Kød & fars',navn:'Kyllingeboller i sød chili med ris',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g hakket kylling', '1 æg', '3 spsk rasp', '1 fed hvidløg', '4 spsk sød chilisovs', '200 g ris', '1 agurk', 'salt'],
 trin:['Rør farsen, og form små boller.', 'Steg dem i 10 min.', 'Vend dem i sød chili.', 'Servér med ris og agurk.']},
{id:'n24-j-flaeskesteg-sandwich',kat:'Danske klassikere',navn:'Flæskestegssandwich',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['300 g kold flæskesteg', '4 boller', '1 glas rødkål', '4 spsk remoulade', 'agurk'],
 trin:['Varm flæskestegen.', 'Flæk bollerne.', 'Fyld med remoulade, flæskesteg, rødkål og agurk.']},
{id:'n24-j-hamburgerryg-stuvet',kat:'Danske klassikere',navn:'Hamburgerryg med stuvet spinat',foto:'',tid:60,portioner:4,tags:[],
 ing:['800 g hamburgerryg', '450 g frossen spinat', '2 spsk smør', '2 spsk mel', '3 dl mælk', '1 kg kartofler', 'muskatnød', 'salt'],
 trin:['Lad ryggen trække i vand ved svag varme i 45 min.', 'Kog kartoflerne.', 'Lav stuvning af smør, mel, mælk og spinat med muskat.', 'Servér ryggen i skiver med spinat og kartofler.']},
{id:'n24-j-boller-paa-pind',kat:'Danske klassikere',navn:'Frikadeller med kold kartoffelsalat',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['500 g hakket svinekød', '1 æg', '1 løg', '1 dl mælk', '3 spsk mel', '800 g kartofler', '1 dl creme fraiche', '1 spsk sennep', 'purløg', 'salt'],
 trin:['Rør farsen, og steg frikadeller.', 'Kog kartoflerne, og lad dem køle.', 'Vend kartoflerne med creme fraiche, sennep og purløg.', 'Servér sammen.']},
{id:'n24-j-oksesuppe',kat:'Supper',navn:'Oksesuppe med grøntsager og byg',foto:'',tid:120,portioner:4,tags:['billig'],
 ing:['600 g suppekød', '100 g perlebyg', '3 gulerødder', '1 porre', '½ selleri', '2 l vand', 'salt', 'peber'],
 trin:['Kog kødet i vand med salt i 1 time.', 'Kom byg i, og kog 30 min.', 'Tilsæt grøntsager i tern, og kog 15 min.', 'Skær kødet i stykker, og kom det tilbage.']},
{id:'n24-j-thai-suppe',kat:'Supper',navn:'Thai-suppe med kylling og kokos',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g kyllingebryst', '1 dåse kokosmælk', '7 dl hønsebouillon', '1 spsk rød karrypasta', '200 g champignon', '1 lime', 'koriander'],
 trin:['Varm karrypasta, og rør kokosmælk og bouillon i.', 'Kom kylling i tynde skiver og svampe i.', 'Kog 8 min.', 'Smag til med lime, og drys koriander over.']},
{id:'n24-j-squashsuppe',kat:'Supper',navn:'Squashsuppe med ost',foto:'',tid:25,portioner:4,tags:['vegetar', 'billig'],
 ing:['3 squash', '1 løg', '2 kartofler', '1 l vand', '2 bouillonterninger', '50 g flødeost', 'salt'],
 trin:['Skær alt i stykker, og kog i vand med bouillon i 15 min.', 'Blend med flødeosten.', 'Smag til.']},
{id:'n24-j-tomat-bulgur',kat:'Billigt & sundt',navn:'Bulgur med tomat og kikærter',foto:'',tid:25,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g bulgur', '1 dåse hakkede tomater', '1 dåse kikærter', '1 løg', '1 tsk paprika', '1 tsk spidskommen', 'salt'],
 trin:['Svits løg og krydderier.', 'Tilsæt tomat, bulgur og 3 dl vand.', 'Kog under låg i 12 min.', 'Vend kikærterne i.']},
{id:'n24-j-kartoffel-kylling-salat',kat:'Billigt & sundt',navn:'Kartoffelsalat med kylling og ærter',foto:'',tid:30,portioner:4,tags:[],
 ing:['800 g kartofler', '300 g kogt kylling', '200 g ærter', '1 dl creme fraiche', '1 spsk sennep', 'purløg', 'salt'],
 trin:['Kog kartoflerne.', 'Kog ærterne kort.', 'Vend kartofler, kylling og ærter med creme fraiche og sennep.', 'Drys purløg over.']},
{id:'n24-j-groent-tortilla',kat:'Billigt & sundt',navn:'Æggetortilla med grøntsager i ovn',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['8 æg', '2 dl mælk', '1 peberfrugt', '1 squash', '1 løg', '50 g revet ost', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Skær grøntsagerne, og læg dem i et smurt fad.', 'Pisk æg, mælk og salt, og hæld over.', 'Drys ost på, og bag i 25 min.']},
{id:'n24-j-aubergine-curry',kat:'Grønt & vegetar',navn:'Auberginekarry med ris',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['2 auberginer', '1 løg', '2 tsk karry', '1 dåse hakkede tomater', '1 dåse kokosmælk', '200 g ris', '1 spsk olie', 'salt'],
 trin:['Kog risene.', 'Steg aubergine i tern i olie.', 'Tilsæt løg og karry, tomat og kokosmælk.', 'Simr 15 min.']},
{id:'n24-j-sod-kartoffel',kat:'Grønt & vegetar',navn:'Bagte søde kartofler med bønner og yoghurt',foto:'',tid:50,portioner:4,tags:['vegetar'],
 ing:['4 søde kartofler', '1 dåse sorte bønner', '1 dåse majs', '2 dl yoghurt', '1 lime', 'salt'],
 trin:['Bag kartoflerne ved 200 grader i 45 min.', 'Varm bønner og majs.', 'Flæk kartoflerne, og fyld dem.', 'Kom yoghurt og lime over.']},
{id:'n24-j-groentsagslasagne-spinat',kat:'Grønt & vegetar',navn:'Spinatlasagne med ricotta',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['12 lasagneplader', '450 g frossen spinat', '250 g ricotta', '2 dåser hakkede tomater', '150 g revet mozzarella', '1 fed hvidløg', 'salt'],
 trin:['Tænd ovnen på 200 grader.', 'Rør spinat, ricotta, hvidløg og salt.', 'Læg plader, tomat og spinat i lag.', 'Drys ost på, og bag i 40 min.']},
{id:'n24-j-laks-ovn-kartofler',kat:'Fisk',navn:'Laks i ovn med citron og kartoffelbåde',foto:'',tid:40,portioner:4,tags:[],
 ing:['400 g laks', '1 kg kartofler', '1 citron', '2 spsk olie', 'dild', 'salt'],
 trin:['Tænd ovnen på 220 grader.', 'Bag kartoffelbåde i olie og salt i 20 min.', 'Læg laksen ved med citron og dild.', 'Bag 12 min. mere.']},
{id:'n24-j-fiskegryde-tomat',kat:'Fisk',navn:'Fiskegryde med tomat og ris',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['500 g sej', '1 dåse hakkede tomater', '1 løg', '1 peberfrugt', '1 tsk paprika', '200 g ris', 'salt'],
 trin:['Kog risene.', 'Svits løg og peberfrugt med paprika.', 'Tilsæt tomat, og kog 10 min.', 'Kom fisken i stykker i, og lad den trække 6 min.']},
{id:'n24-j-tun-fad',kat:'Fisk',navn:'Tunfad med pasta og majs i ovn',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['300 g pasta', '1 dåse tun', '1 dåse majs', '2 dl madlavningsfløde', '100 g revet ost', 'salt'],
 trin:['Tænd ovnen på 200 grader, og kog pastaen.', 'Bland pasta, tun, majs og fløde i et fad.', 'Drys ost på.', 'Bag i 15 min.']},
{id:'n24-j-taco-suppe',kat:'Mexicansk & street food',navn:'Tacosuppe',foto:'',tid:35,portioner:4,tags:[],
 ing:['300 g hakket oksekød', '1 løg', '1 pose tacokrydderi', '1 dåse hakkede tomater', '1 dåse kidneybønner', '1 dåse majs', '1 l vand', '1 dl creme fraiche', 'tortillachips'],
 trin:['Brun kødet med løg og tacokrydderi.', 'Tilsæt tomat, bønner, majs og vand.', 'Kog 15 min.', 'Servér med creme fraiche og chips.']},
{id:'n24-j-kebab-pita',kat:'Unges favoritter',navn:'Hjemmelavet kebab i pita',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g hakket oksekød', '1 tsk kebabkrydderi', '4 pitabrød', '1 hjertesalat', '2 tomater', '1 rødløg', '2 dl hvidløgsdressing'],
 trin:['Steg kødet med kebabkrydderi.', 'Varm pitabrødene.', 'Fyld med salat, tomat, løg og kød.', 'Kom dressing over.']},
{id:'n24-j-fiske-burger',kat:'Unges favoritter',navn:'Fiskeburger med remoulade',foto:'',tid:25,portioner:4,tags:[],
 ing:['4 fiskefileter (panerede)', '4 burgerboller', '1 hjertesalat', '4 spsk remoulade', '1 tomat'],
 trin:['Bag fisken efter pakken.', 'Rist bollerne.', 'Kom salat, fisk, tomat og remoulade i bollerne.']},
{id:'n24-j-aeblemuffins',kat:'Bagning & kager',navn:'Æblemuffins med kanel',foto:'',tid:35,portioner:4,tags:[],
 ing:['250 g hvedemel', '125 g sukker', '2 tsk bagepulver', '1 tsk kanel', '2 æg', '1 dl olie', '2 dl mælk', '2 æbler'],
 trin:['Tænd ovnen på 200 grader.', 'Bland mel, sukker, bagepulver og kanel.', 'Rør æg, olie og mælk i, og vend æbletern i.', 'Bag 12 muffins i 20 min.']},
{id:'n24-j-rugbrod-hjemme',kat:'Bagning & kager',navn:'Hjemmebagt rugbrød',foto:'',tid:1440,portioner:4,tags:['billig'],
 ing:['1 l lunkent vand', '1 tsk gær', '2 tsk salt', '500 g groft rugmel', '300 g hvedemel', '200 g knækket rug', '100 g solsikkekerner'],
 trin:['Rør alt sammen til en tyk dej.', 'Hæld den i en smurt form, og lad den hæve under klæde natten over.', 'Bag ved 180 grader i 1½ time.', 'Lad brødet køle helt af, før det skæres.']}
]);
Object.assign(CA_PRIS,{"n24-j-kylling-fl-pasta": 34.0, "n24-j-spaghetti-kodboller": 28.0, "n24-j-pasta-broccoli-ost": 16.0, "n24-j-orzo-kylling": 30.0, "n24-j-kyllingelaar-bbq": 32.0, "n24-j-oksekod-broccoli": 44.0, "n24-j-kylling-teriyaki": 30.0, "n24-j-ris-aeg-kylling": 24.0, "n24-j-hakkebof-svampe": 36.0, "n24-j-kyllingeboller-sod": 30.0, "n24-j-flaeskesteg-sandwich": 30.0, "n24-j-hamburgerryg-stuvet": 46.0, "n24-j-boller-paa-pind": 30.0, "n24-j-oksesuppe": 34.0, "n24-j-thai-suppe": 32.0, "n24-j-squashsuppe": 14.0, "n24-j-tomat-bulgur": 14.0, "n24-j-kartoffel-kylling-salat": 26.0, "n24-j-groent-tortilla": 16.0, "n24-j-aubergine-curry": 20.0, "n24-j-sod-kartoffel": 22.0, "n24-j-groentsagslasagne-spinat": 30.0, "n24-j-laks-ovn-kartofler": 52.0, "n24-j-fiskegryde-tomat": 32.0, "n24-j-tun-fad": 22.0, "n24-j-taco-suppe": 28.0, "n24-j-kebab-pita": 30.0, "n24-j-fiske-burger": 32.0, "n24-j-aeblemuffins": 20.0, "n24-j-rugbrod-hjemme": 20.0});
// Version 55
STD_OPSKRIFTER.push(...[
{id:'n24-k-let-kylling-wok',kat:'Slankemad',navn:'Let kyllingewok med bønnespirer',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g kyllingebryst', '200 g bønnespirer', '1 peberfrugt', '2 forårsløg', '3 spsk sojasovs', '1 tsk ingefær', '1 tsk olie'],
 trin:['Steg kyllingen i strimler i olien.', 'Tilsæt peberfrugt og ingefær.', 'Kom bønnespirer og forårsløg i, og steg 2 min.', 'Smag til med soja.']},
{id:'n24-k-let-torsk-tomat',kat:'Slankemad',navn:'Torsk i tomatsovs med grøntsager',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['500 g torsk', '1 dåse hakkede tomater', '1 squash', '1 løg', '1 tsk oregano', 'salt', 'peber'],
 trin:['Svits løg og squash i lidt vand.', 'Tilsæt tomat og oregano, og kog 8 min.', 'Læg fisken i sovsen, læg låg på, og lad den trække 8 min.', 'Servér med salat.']},
{id:'n24-k-let-kalkun-salat',kat:'Slankemad',navn:'Kalkunsalat med æble og spinat',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['300 g kalkunbryst', '100 g spinat', '1 æble', '1 agurk', '1 citron', '1 tsk olie', 'salt'],
 trin:['Steg kalkunen, og skær den i strimler.', 'Skær æble og agurk.', 'Bland med spinat.', 'Dryp med citron og olie.']},
{id:'n24-k-let-groentsagssuppe-kylling',kat:'Slankemad',navn:'Grøntsagssuppe med kylling',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['300 g kyllingebryst', '2 gulerødder', '1 porre', '1 squash', '1 dåse hakkede tomater', '1,2 l bouillon', 'salt'],
 trin:['Skær grøntsager og kylling i stykker.', 'Kog dem i bouillon med tomat i 20 min.', 'Smag til med salt og peber.']},
{id:'n24-k-let-blomkaalsris',kat:'Slankemad',navn:'Blomkålsris med rejer og æg',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['1 blomkål', '200 g rejer', '2 æg', '2 forårsløg', '2 spsk sojasovs', '1 tsk olie'],
 trin:['Riv blomkålen groft.', 'Steg den i olie i 5 min.', 'Rør æggene i, og tilsæt rejer.', 'Smag til med soja og forårsløg.']},
{id:'n24-k-let-ovnlaks',kat:'Slankemad',navn:'Ovnlaks med broccoli og citron',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['400 g laks', '1 broccoli', '1 citron', '1 tsk dild', 'salt', 'peber'],
 trin:['Tænd ovnen på 200 grader.', 'Læg laks og broccoli i et fad.', 'Krydr med citron, dild, salt og peber.', 'Bag i 15 min.']},
{id:'n24-k-let-hytteost-omelet',kat:'Slankemad',navn:'Omelet med hytteost og tomat',foto:'',tid:15,portioner:4,tags:['let', 'vegetar', 'hurtig'],
 ing:['4 æg', '100 g hytteost', '2 tomater', 'purløg', '1 tsk olie', 'salt'],
 trin:['Pisk æggene med salt.', 'Steg omeletten i olien.', 'Kom hytteost og tomat på.', 'Fold den, og drys purløg over.']},
{id:'n24-k-let-linsesuppe',kat:'Slankemad',navn:'Let linsesuppe med spinat',foto:'',tid:30,portioner:4,tags:['let', 'vegetar', 'billig'],
 ing:['150 g røde linser', '1 løg', '2 gulerødder', '100 g spinat', '1 l bouillon', '1 tsk spidskommen'],
 trin:['Svits løg og gulerødder i lidt vand.', 'Tilsæt linser, bouillon og spidskommen, og kog 20 min.', 'Rør spinaten i.']},
{id:'n24-k-let-chili-kylling',kat:'Slankemad',navn:'Kyllingechili med bønner',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['400 g hakket kylling', '1 dåse kidneybønner', '1 dåse hakkede tomater', '1 løg', '1 peberfrugt', '2 tsk chilikrydderi', 'salt'],
 trin:['Brun kyllingen med løg.', 'Tilsæt peberfrugt, krydderi og tomat.', 'Kog 15 min., og kom bønnerne i.', 'Servér med salat.']},
{id:'n24-k-let-skyr-dessert',kat:'Slankemad',navn:'Skyr med kanel og æble',foto:'',tid:5,portioner:4,tags:['let', 'hurtig', 'vegetar'],
 ing:['4 dl skyr', '2 æbler', '1 tsk kanel'],
 trin:['Riv æblerne.', 'Rør dem i skyren.', 'Drys kanel over.']},
{id:'n24-k-billig-kartofler-sovs',kat:'Billigt & sundt',navn:'Kartofler med brun sovs og spejlæg',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['1 kg kartofler', '4 æg', '3 dl bouillon', '1 spsk mel', '1 spsk smør', 'kulør', 'salt'],
 trin:['Kog kartoflerne.', 'Lav brun sovs af smør, mel og bouillon.', 'Steg spejlæg.', 'Servér sammen.']},
{id:'n24-k-billig-pasta-aeg',kat:'Billigt & sundt',navn:'Pasta med æg og ost',foto:'',tid:15,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['300 g pasta', '3 æg', '50 g revet ost', 'peber', 'salt'],
 trin:['Kog pastaen.', 'Pisk æg og ost.', 'Vend den varme pasta med æggemassen væk fra varmen.', 'Krydr med peber.']},
{id:'n24-k-billig-ris-kaal',kat:'Billigt & sundt',navn:'Ris med kål og pølse',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['200 g ris', '¼ hvidkål', '3 pølser', '1 løg', '2 spsk sojasovs', '1 spsk olie'],
 trin:['Kog risene.', 'Steg pølser, løg og kål.', 'Vend risene i.', 'Smag til med soja.']},
{id:'n24-k-billig-kartoffelsuppe-poelse',kat:'Billigt & sundt',navn:'Kartoffelsuppe med pølse og gulerod',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['800 g kartofler', '2 gulerødder', '1 løg', '1,2 l vand', '2 bouillonterninger', '3 pølser', 'salt'],
 trin:['Kog grøntsagerne i vand med bouillon i 20 min.', 'Mos suppen groft.', 'Kom pølser i skiver i.', 'Varm igennem.']},
{id:'n24-k-billig-havre-boffer',kat:'Billigt & sundt',navn:'Havrebøffer med løg og ost',foto:'',tid:30,portioner:4,tags:['billig', 'vegetar'],
 ing:['3 dl havregryn', '2 dl mælk', '2 æg', '1 løg', '50 g revet ost', '1 spsk olie', 'salt'],
 trin:['Rør havregryn og mælk, og lad dem trække 10 min.', 'Rør æg, løg, ost og salt i.', 'Steg bøffer i olie.', 'Servér med kartofler eller salat.']},
{id:'n24-k-billig-tomat-bonner',kat:'Billigt & sundt',navn:'Bønner i tomat på ristet brød',foto:'',tid:10,portioner:4,tags:['billig', 'vegetar', 'hurtig'],
 ing:['1 dåse bønner i tomat', '4 skiver brød', '50 g revet ost'],
 trin:['Varm bønnerne.', 'Rist brødet.', 'Kom bønner på brødet, og drys ost over.']},
{id:'n24-k-billig-kylling-ris-suppe',kat:'Billigt & sundt',navn:'Risengrødsvælling med kylling',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['4 kyllingeunderlår', '100 g ris', '2 gulerødder', '1,5 l vand', '2 bouillonterninger', 'salt'],
 trin:['Kog lårene i vand med bouillon i 20 min.', 'Tilsæt ris og gulerødder, og kog 15 min.', 'Pil kødet af lårene, og kom det i.']},
{id:'n24-k-billig-linsepasta',kat:'Billigt & sundt',navn:'Pasta med røde linser og spinat',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['300 g pasta', '100 g røde linser', '1 dåse hakkede tomater', '100 g spinat', '1 løg', 'salt'],
 trin:['Kog pastaen.', 'Kog linser, tomat og løg med 3 dl vand i 12 min.', 'Rør spinaten i.', 'Vend pastaen i.']},
{id:'n24-k-julesalat',kat:'Julemad',navn:'Grønlangkål med brunede kartofler og skinke',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g grønkål', '2 spsk smør', '2 spsk mel', '4 dl mælk', '1 kg små kartofler', '100 g sukker', '400 g kogt skinke', 'salt'],
 trin:['Kog grønkålen, og hak den fint.', 'Lav stuvning af smør, mel og mælk, og rør kålen i.', 'Brun kartoflerne i karamel af sukker og smør.', 'Servér med skinke.']},
{id:'n24-k-juleand-bryst',kat:'Julemad',navn:'Andebryst med rødkål og brunede kartofler',foto:'',tid:45,portioner:4,tags:[],
 ing:['2 andebryster', '1 glas rødkål', '1 kg små kartofler', '100 g sukker', '30 g smør', '2 dl bouillon', '1 spsk ribsgelé', 'salt'],
 trin:['Rids skindet, og steg brysterne med skindet nedad i 8 min., vend, og steg i ovnen ved 180 grader i 12 min.', 'Brun kartoflerne.', 'Lav sovs af stegefedt, bouillon og ribsgelé.', 'Servér med rødkål.']},
{id:'n24-k-julefrokost-aeg',kat:'Julemad',navn:'Æg og rejer til julefrokost',foto:'',tid:15,portioner:4,tags:[],
 ing:['6 æg', '200 g rejer', '3 spsk mayonnaise', '1 citron', 'dild', 'rugbrød'],
 trin:['Kog æggene i 9 min., og halver dem.', 'Kom mayonnaise og rejer på.', 'Pynt med citron og dild.', 'Servér på rugbrød.']},
{id:'n24-k-risalamande-rest',kat:'Julemad',navn:'Risalamande-kage af rester',foto:'',tid:20,portioner:4,tags:[],
 ing:['4 dl kold risalamande', '1 pakke kammerjunkere', '1 glas kirsebærsovs'],
 trin:['Kom kammerjunkere i bunden af glas.', 'Kom risalamande over.', 'Hæld kirsebærsovs over.']},
{id:'n24-k-julebag-klejner-ovn',kat:'Julebag',navn:'Pebernødder med chokolade',foto:'',tid:60,portioner:4,tags:[],
 ing:['250 g hvedemel', '125 g smør', '125 g sukker', '1 dl fløde', '1 tsk kardemomme', '1 tsk kanel', '1 tsk hjortetakssalt', '100 g mørk chokolade'],
 trin:['Ælt en dej af alt undtagen chokoladen.', 'Rul pølser, og skær små stykker.', 'Bag ved 200 grader i 8–10 min.', 'Dyp dem halvt i smeltet chokolade.']},
{id:'n24-k-julebag-kokostoppe',kat:'Julebag',navn:'Kokostoppe med chokolade',foto:'',tid:40,portioner:4,tags:[],
 ing:['3 æggehvider', '150 g sukker', '200 g kokosmel', '100 g mørk chokolade'],
 trin:['Pisk hviderne med sukker.', 'Vend kokos i.', 'Sæt små toppe på bagepapir, og bag ved 175 grader i 15 min.', 'Dyp bunden i chokolade.']},
{id:'n24-k-julebag-nougat',kat:'Julebag',navn:'Nougatkugler med flormelis',foto:'',tid:20,portioner:4,tags:[],
 ing:['200 g nougat', '50 g hakkede hasselnødder', '50 g flormelis'],
 trin:['Ælt nougaten blød.', 'Form små kugler.', 'Rul dem i nødder eller flormelis.', 'Stil dem koldt.']},
{id:'n24-k-julebag-dadelkugler',kat:'Julebag',navn:'Julekugler med dadler og appelsin (uden sukker)',foto:'',tid:15,portioner:4,tags:['vegetar'],
 ing:['200 g dadler', '100 g mandler', '1 appelsin', '1 tsk kanel', 'kokosmel'],
 trin:['Blend dadler, mandler, revet appelsinskal og kanel.', 'Form små kugler.', 'Rul dem i kokos.']},
{id:'n24-k-julebag-snegle',kat:'Julebag',navn:'Julesnegle med kanel og kardemomme',foto:'',tid:120,portioner:4,tags:[],
 ing:['50 g gær', '2,5 dl mælk', '75 g smør', '50 g sukker', '1 æg', '500 g hvedemel', '100 g smør til fyld', '100 g brun farin', '1 tsk kardemomme', '2 tsk kanel'],
 trin:['Lav en gærdej, og lad den hæve 45 min.', 'Rul den ud, og smør fyld af smør, farin og krydderier på.', 'Rul sammen, skær skiver, og lad dem hæve 20 min.', 'Bag ved 200 grader i 12–15 min.']},
{id:'n24-k-smoothie-jul',kat:'Smoothies',navn:'Julesmoothie med appelsin og kanel',foto:'',tid:5,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['2 appelsiner', '1 banan', '2 dl yoghurt', '1 tsk kanel', 'isterninger'],
 trin:['Skræl appelsinerne.', 'Blend alt, til det er glat.']},
{id:'n24-k-sovs-brun',kat:'Sovser',navn:'Brun sovs fra bunden',foto:'fotos/retter/v4/so-brun.jpg',tid:15,portioner:4,tags:['billig'],
 ing:['2 spsk smør', '2 spsk mel', '4 dl bouillon', 'kulør', 'salt', 'peber'],
 trin:['Smelt smørret, og rør melet i.', 'Lad det brune let.', 'Pisk bouillonen i lidt ad gangen.', 'Kog 5 min., og smag til med kulør, salt og peber.']},
{id:'n24-k-sovs-hvidlog',kat:'Sovser',navn:'Hvidløgsdressing',foto:'',tid:5,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['2 dl creme fraiche', '2 fed hvidløg', '1 tsk citronsaft', 'salt'],
 trin:['Riv hvidløget.', 'Rør alt sammen.', 'Stil koldt i 15 min.']}
]);
Object.assign(CA_PRIS,{"n24-k-let-kylling-wok": 30.0, "n24-k-let-torsk-tomat": 42.0, "n24-k-let-kalkun-salat": 34.0, "n24-k-let-groentsagssuppe-kylling": 26.0, "n24-k-let-blomkaalsris": 34.0, "n24-k-let-ovnlaks": 50.0, "n24-k-let-hytteost-omelet": 18.0, "n24-k-let-linsesuppe": 12.0, "n24-k-let-chili-kylling": 30.0, "n24-k-let-skyr-dessert": 12.0, "n24-k-billig-kartofler-sovs": 12.0, "n24-k-billig-pasta-aeg": 10.0, "n24-k-billig-ris-kaal": 16.0, "n24-k-billig-kartoffelsuppe-poelse": 16.0, "n24-k-billig-havre-boffer": 10.0, "n24-k-billig-tomat-bonner": 10.0, "n24-k-billig-kylling-ris-suppe": 18.0, "n24-k-billig-linsepasta": 14.0, "n24-k-julesalat": 40.0, "n24-k-juleand-bryst": 90.0, "n24-k-julefrokost-aeg": 30.0, "n24-k-risalamande-rest": 20.0, "n24-k-julebag-klejner-ovn": 22.0, "n24-k-julebag-kokostoppe": 20.0, "n24-k-julebag-nougat": 24.0, "n24-k-julebag-dadelkugler": 20.0, "n24-k-julebag-snegle": 26.0, "n24-k-smoothie-jul": 12.0, "n24-k-sovs-brun": 6.0, "n24-k-sovs-hvidlog": 8.0});
// Version 56
STD_OPSKRIFTER.push(...[
{id:'n24-l-kylling-mango-karry',kat:'Kød & fars',navn:'Kylling i mangokarry med ris',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 løg', '2 tsk karry', '1 dåse kokosmælk', '3 spsk mangochutney', '200 g ris', '1 spsk olie', 'salt'],
 trin:['Kog risene.', 'Brun kyllingen med løg og karry.', 'Tilsæt kokosmælk og chutney.', 'Simr 15 min.']},
{id:'n24-l-svinekod-aebler',kat:'Kød & fars',navn:'Svinekød med æbler og løg',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g svinekød i strimler', '2 æbler', '2 løg', '2 dl madlavningsfløde', '1 tsk timian', '1 kg kartofler', '1 spsk smør', 'salt'],
 trin:['Kog kartoflerne.', 'Steg kødet i smør, og tag det af.', 'Steg løg og æble bløde.', 'Kom kødet tilbage med fløde og timian, og kog op.']},
{id:'n24-l-oksekod-chili-ris',kat:'Kød & fars',navn:'Oksekød i chilisovs med ris',foto:'',tid:30,portioner:4,tags:[],
 ing:['400 g oksekød i strimler', '1 peberfrugt', '1 løg', '3 spsk sød chilisovs', '2 spsk sojasovs', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kødet hurtigt.', 'Tilsæt løg og peberfrugt.', 'Vend chilisovs og soja i.']},
{id:'n24-l-kylling-spinat-fl',kat:'Kød & fars',navn:'Kylling med spinat og flødeost',foto:'',tid:30,portioner:4,tags:[],
 ing:['4 kyllingebryst', '200 g spinat', '100 g flødeost', '1 fed hvidløg', '200 g ris', '1 spsk olie', 'salt'],
 trin:['Kog risene.', 'Steg kyllingen 6 min. på hver side.', 'Tilsæt spinat, hvidløg og flødeost.', 'Rør til en cremet sovs.']},
{id:'n24-l-hakket-kod-kartoffelmos-ovn',kat:'Kød & fars',navn:'Kødsovs med kartoffelmos i ovn',foto:'',tid:60,portioner:4,tags:['billig'],
 ing:['400 g hakket oksekød', '1 løg', '2 gulerødder', '1 dåse hakkede tomater', '1 kg kartofler', '2 dl mælk', '50 g revet ost', 'salt'],
 trin:['Brun kødet med løg og revne gulerødder, og tilsæt tomat.', 'Kog kartoflerne, og mos dem med mælk.', 'Kom kødsovs i et fad, mos ovenpå, og drys ost på.', 'Bag ved 200 grader i 20 min.']},
{id:'n24-l-medister-kaal',kat:'Danske klassikere',navn:'Medister med stuvet hvidkål',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['600 g medisterpølse', '½ hvidkål', '2 spsk smør', '2 spsk mel', '4 dl mælk', '1 kg kartofler', 'muskatnød', 'salt'],
 trin:['Kog kartoflerne og kålen.', 'Steg medisteren.', 'Lav hvid sovs, og vend kålen i med muskat.', 'Servér sammen.']},
{id:'n24-l-hakkeboeffer-roedbede',kat:'Danske klassikere',navn:'Hakkebøf med rødbeder og kapers (à la Lindström)',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '100 g syltede rødbeder', '2 spsk kapers', '1 løg', '1 æg', '2 spsk smør', '1 kg kartofler', 'salt'],
 trin:['Kog kartoflerne.', 'Rør kød med hakkede rødbeder, kapers, løg, æg og salt.', 'Form bøffer, og steg dem i smør.', 'Servér med kartofler.']},
{id:'n24-l-sildesalat',kat:'Danske klassikere',navn:'Sildesalat med rødbede og æble',foto:'',tid:20,portioner:4,tags:[],
 ing:['1 glas marinerede sild', '1 æble', '3 syltede rødbeder', '1 dl creme fraiche', '1 spsk mayonnaise', 'rugbrød'],
 trin:['Skær sild, æble og rødbeder i tern.', 'Rør creme fraiche og mayonnaise.', 'Vend det hele sammen.', 'Servér på rugbrød.']},
{id:'n24-l-porre-suppe-ost',kat:'Supper',navn:'Porresuppe med flødeost',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['3 porrer', '2 kartofler', '1 l bouillon', '100 g flødeost', 'salt'],
 trin:['Kog porre og kartofler i bouillon i 15 min.', 'Blend med flødeosten.', 'Smag til.']},
{id:'n24-l-kikaertesuppe',kat:'Supper',navn:'Kikærtesuppe med tomat og spinat',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 dåse kikærter', '1 dåse hakkede tomater', '1 løg', '1 tsk spidskommen', '100 g spinat', '1 l bouillon', 'salt'],
 trin:['Svits løg og spidskommen.', 'Tilsæt tomat, kikærter og bouillon, og kog 15 min.', 'Rør spinaten i.']},
{id:'n24-l-groen-suppe',kat:'Supper',navn:'Grøn suppe med broccoli og ærter',foto:'',tid:25,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 broccoli', '200 g frosne ærter', '1 løg', '1 l bouillon', '1 dl creme fraiche', 'salt'],
 trin:['Kog broccoli, løg og ærter i bouillon i 10 min.', 'Blend suppen.', 'Servér med creme fraiche.']},
{id:'n24-l-ris-groent-aeg',kat:'Billigt & sundt',navn:'Risret med grønt og spejlæg',foto:'',tid:25,portioner:4,tags:['billig', 'vegetar'],
 ing:['200 g ris', '1 pose frosne grøntsager', '4 æg', '2 spsk sojasovs', '1 spsk olie'],
 trin:['Kog risene.', 'Steg grøntsagerne, og vend risene i med soja.', 'Steg spejlæg.', 'Læg et æg på hver portion.']},
{id:'n24-l-pastasalat-kylling-pesto',kat:'Billigt & sundt',navn:'Pastasalat med kylling og pesto',foto:'',tid:25,portioner:4,tags:[],
 ing:['250 g pasta', '300 g kogt kylling', '3 spsk pesto', '200 g cherrytomater', '100 g spinat', '30 g parmesan'],
 trin:['Kog pastaen, og skyl den kold.', 'Skær kylling og tomater.', 'Vend alt med pesto og spinat.', 'Drys parmesan over.']},
{id:'n24-l-kartoffel-salat-groen',kat:'Billigt & sundt',navn:'Grøn kartoffelsalat med pesto',foto:'',tid:25,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 kg små kartofler', '3 spsk pesto', '200 g grønne bønner', '1 citron', 'salt'],
 trin:['Kog kartofler og bønner.', 'Vend dem med pesto og citron.', 'Smag til med salt.']},
{id:'n24-l-squash-pasta-fl',kat:'Grønt & vegetar',navn:'Squashpasta med citron og flødeost',foto:'',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['300 g pasta', '2 squash', '100 g flødeost', '1 citron', 'salt', 'peber'],
 trin:['Kog pastaen.', 'Riv squashen, og steg den 3 min.', 'Rør flødeost og citron i.', 'Vend pastaen i.']},
{id:'n24-l-groent-gryde-kokos',kat:'Grønt & vegetar',navn:'Grøntsagsgryde med kokos og kikærter',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['1 dåse kikærter', '1 dåse kokosmælk', '1 søde kartoffel', '100 g spinat', '1 løg', '2 tsk karry', '200 g ris'],
 trin:['Kog risene.', 'Svits løg og karry, og tilsæt søde kartofler i tern og kokosmælk.', 'Kog 15 min., og kom kikærter og spinat i.', 'Servér med ris.']},
{id:'n24-l-tofu-karry',kat:'Grønt & vegetar',navn:'Tofu i rød karry',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['300 g tofu', '1 dåse kokosmælk', '2 spsk rød karrypasta', '1 peberfrugt', '200 g sukkerærter', '200 g ris'],
 trin:['Kog risene.', 'Steg tofuen gylden.', 'Tilsæt karrypasta, kokosmælk og grøntsager.', 'Kog 5 min.']},
{id:'n24-l-pasta-tun-oliven',kat:'Pasta & nudler',navn:'Pasta puttanesca med tun',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g spaghetti', '1 dåse tun', '1 dåse hakkede tomater', '50 g oliven', '1 spsk kapers', '1 fed hvidløg'],
 trin:['Kog pastaen.', 'Svits hvidløg, og tilsæt tomat, oliven og kapers.', 'Kog 8 min., og rør tun i.', 'Vend pastaen i.']},
{id:'n24-l-mac-cheese-bacon',kat:'Pasta & nudler',navn:'Makaroni med ost og bacon',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g makaroni', '100 g bacon', '2 spsk smør', '2 spsk mel', '4 dl mælk', '150 g revet ost'],
 trin:['Kog makaronien.', 'Steg baconen sprød.', 'Lav ostesovs af smør, mel, mælk og ost.', 'Vend makaroni og bacon i sovsen.']},
{id:'n24-l-nudler-peanut-kylling',kat:'Wok',navn:'Nudler med kylling og peanutsovs',foto:'',tid:25,portioner:4,tags:[],
 ing:['250 g nudler', '300 g kyllingebryst', '1 pose wokgrøntsager', '3 spsk peanutbutter', '3 spsk sojasovs', '1 lime'],
 trin:['Kog nudlerne.', 'Steg kylling og grøntsager.', 'Rør peanutbutter, soja, lime og lidt vand.', 'Vend det hele sammen.']},
{id:'n24-l-laks-wok',kat:'Wok',navn:'Laks med nudler og grøntsager',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g laks', '250 g nudler', '1 pose wokgrøntsager', '3 spsk teriyakisovs', '1 spsk olie'],
 trin:['Kog nudlerne.', 'Steg laksen i tern forsigtigt.', 'Tilsæt grøntsager.', 'Vend nudler og teriyaki i.']},
{id:'n24-l-sej-panade-ovn',kat:'Fisk',navn:'Sej med citronpanade i ovn',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['500 g sej', '1 dl rasp', '1 citron', '2 spsk smeltet smør', '1 kg kartofler', 'persille', 'salt'],
 trin:['Tænd ovnen på 200 grader, og kog kartoflerne.', 'Rør rasp, citronskal, smør, persille og salt.', 'Læg fisken i et fad, og kom panaden ovenpå.', 'Bag i 15 min.']},
{id:'n24-l-rejer-hvidlog-pasta',kat:'Fisk',navn:'Spaghetti med rejer og chili',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g spaghetti', '250 g rejer', '3 fed hvidløg', '1 chili', '2 spsk olie', 'persille', 'citron'],
 trin:['Kog pastaen.', 'Svits hvidløg og chili i olie.', 'Tilsæt rejerne, og varm dem.', 'Vend pastaen i med persille og citron.']},
{id:'n24-l-nachos-kylling',kat:'Mexicansk & street food',navn:'Nachos med kylling og ost',foto:'',tid:25,portioner:4,tags:[],
 ing:['200 g tortillachips', '300 g kyllingebryst', '1 pose tacokrydderi', '150 g revet ost', '1 dl salsa', '1 dl creme fraiche'],
 trin:['Tænd ovnen på 200 grader.', 'Steg kyllingen med tacokrydderi.', 'Fordel chips, kylling og ost i et fad, og bag i 8 min.', 'Kom salsa og creme fraiche på.']},
{id:'n24-l-panini',kat:'Unges favoritter',navn:'Toast med kylling og pesto',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['8 skiver brød', '200 g kogt kylling', '2 spsk pesto', '100 g mozzarella', '1 tomat'],
 trin:['Smør pesto på brødet.', 'Læg kylling, tomat og ost på.', 'Læg låg på, og rist i sandwichjern eller på panden.']},
{id:'n24-l-havregrod-chokolade',kat:'Ris, korn & grød',navn:'Havregrød med kakao og banan',foto:'',tid:10,portioner:4,tags:['hurtig', 'vegetar'],
 ing:['2 dl havregryn', '5 dl mælk', '1 spsk kakao', '1 banan'],
 trin:['Kog havregryn med mælk og kakao i 4 min.', 'Skær bananen i skiver, og kom den ovenpå.']},
{id:'n24-l-skaerekage-kanel',kat:'Bagning & kager',navn:'Kanelkage i bradepande',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['250 g smør', '250 g sukker', '4 æg', '250 g hvedemel', '2 tsk bagepulver', '1 dl mælk', '100 g blødt smør', '100 g brun farin', '2 tsk kanel'],
 trin:['Tænd ovnen på 180 grader.', 'Rør en kagedej af smør, sukker, æg, mel, bagepulver og mælk, og fordel den i en bradepande.', 'Rør smør, farin og kanel, og klat det ovenpå.', 'Bag i 25 min.']}
]);
Object.assign(CA_PRIS,{"n24-l-kylling-mango-karry": 34.0, "n24-l-svinekod-aebler": 32.0, "n24-l-oksekod-chili-ris": 40.0, "n24-l-kylling-spinat-fl": 34.0, "n24-l-hakket-kod-kartoffelmos-ovn": 30.0, "n24-l-medister-kaal": 34.0, "n24-l-hakkeboeffer-roedbede": 38.0, "n24-l-sildesalat": 26.0, "n24-l-porre-suppe-ost": 18.0, "n24-l-kikaertesuppe": 14.0, "n24-l-groen-suppe": 16.0, "n24-l-ris-groent-aeg": 14.0, "n24-l-pastasalat-kylling-pesto": 30.0, "n24-l-kartoffel-salat-groen": 16.0, "n24-l-squash-pasta-fl": 18.0, "n24-l-groent-gryde-kokos": 20.0, "n24-l-tofu-karry": 26.0, "n24-l-pasta-tun-oliven": 22.0, "n24-l-mac-cheese-bacon": 22.0, "n24-l-nudler-peanut-kylling": 30.0, "n24-l-laks-wok": 48.0, "n24-l-sej-panade-ovn": 30.0, "n24-l-rejer-hvidlog-pasta": 36.0, "n24-l-nachos-kylling": 30.0, "n24-l-panini": 24.0, "n24-l-havregrod-chokolade": 8.0, "n24-l-skaerekage-kanel": 18.0});
// Version 59
STD_OPSKRIFTER.push(...[
{id:'n24-cn-foraarsruller',kat:'Kinesisk',navn:'Forårsruller med svinekød og grønt',foto:'',tid:45,portioner:4,tags:[],
 ing:['12 forårsrulleplader', '250 g hakket svinekød', '¼ spidskål', '1 gulerod', '100 g bønnespirer', '2 spsk sojasovs', '1 tsk revet ingefær', 'olie til stegning', 'sød chilisovs'],
 trin:['Steg kødet, og tilsæt snittet kål, revet gulerod, bønnespirer, soja og ingefær. Lad fyldet køle af.', 'Kom en skefuld fyld på hver plade, fold siderne ind, og rul stramt.', 'Steg rullerne i olie, til de er gyldne, eller bag dem ved 220 grader i 15 min.', 'Servér med sød chilisovs.']},
{id:'n24-cn-wonton-suppe',kat:'Kinesisk',navn:'Wontonsuppe',foto:'',tid:45,portioner:4,tags:[],
 ing:['20 wontonplader', '250 g hakket svinekød', '1 forårsløg', '1 tsk revet ingefær', '2 spsk sojasovs', '1,5 l hønsebouillon', '1 pak choi'],
 trin:['Rør kød, forårsløg, ingefær og 1 spsk soja.', 'Kom en lille klat på hver plade, fugt kanten, og fold dem sammen.', 'Kog bouillonen op med resten af sojaen.', 'Kog wontons og pak choi i suppen i 5 min.']},
{id:'n24-cn-dumplings',kat:'Kinesisk',navn:'Kinesiske dumplings (jiaozi)',foto:'',tid:60,portioner:4,tags:[],
 ing:['30 dumplingplader', '300 g hakket svinekød', '¼ spidskål', '2 forårsløg', '1 tsk revet ingefær', '2 spsk sojasovs', '1 spsk olie', '3 spsk sojasovs og 1 spsk eddike til dip'],
 trin:['Snit kålen fint, og rør den med kød, forårsløg, ingefær og soja.', 'Kom fyld på hver plade, og klem kanten sammen.', 'Steg dem i olie i 2 min., hæld 1 dl vand på, læg låg på, og damp i 6 min.', 'Servér med dip af soja og eddike.']},
{id:'n24-cn-kylling-sesam',kat:'Kinesisk',navn:'Sesamkylling med ris',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '2 spsk maizena', '3 spsk sojasovs', '2 spsk honning', '1 spsk eddike', '2 spsk sesamfrø', '200 g ris', '2 forårsløg', '3 spsk olie'],
 trin:['Kog risene.', 'Vend kyllingestykkerne i maizena, og steg dem sprøde i olie.', 'Kog soja, honning og eddike op, og vend kyllingen i.', 'Drys sesam og forårsløg over.']},
{id:'n24-cn-sod-sur-kylling',kat:'Kinesisk',navn:'Sød og sur kylling på kinesisk',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 æg', '3 spsk maizena', '1 peberfrugt', '1 løg', '1 dåse ananas', '4 spsk ketchup', '2 spsk eddike', '2 spsk sukker', '200 g ris', 'olie'],
 trin:['Kog risene.', 'Vend kyllingen i æg og maizena, og steg den sprød.', 'Steg løg og peberfrugt, og tilsæt ananas, ketchup, eddike, sukker og lidt ananassaft.', 'Vend kyllingen i sovsen.']},
{id:'n24-cn-oksekod-sortbonne',kat:'Kinesisk',navn:'Oksekød i sort bønnesovs',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g oksekød i strimler', '3 spsk sort bønnesovs', '1 peberfrugt', '1 løg', '1 fed hvidløg', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kødet hurtigt ved høj varme.', 'Tilsæt løg, peberfrugt og hvidløg.', 'Vend den sorte bønnesovs i.']},
{id:'n24-cn-chop-suey',kat:'Kinesisk',navn:'Chop suey med kylling',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g kyllingebryst', '200 g bønnespirer', '1 gulerod', '2 stænger selleri', '200 g champignon', '3 spsk sojasovs', '1 tsk maizena', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kyllingen i strimler.', 'Tilsæt grøntsagerne, og steg 4 min.', 'Rør soja og maizena i lidt vand, og hæld over.']},
{id:'n24-cn-ris-kinesisk',kat:'Kinesisk',navn:'Kinesiske stegte ris med skinke',foto:'',tid:20,portioner:4,tags:['billig', 'hurtig'],
 ing:['600 g kolde kogte ris', '150 g skinke', '3 æg', '200 g frosne ærter', '3 forårsløg', '3 spsk sojasovs', '1 spsk olie'],
 trin:['Steg skinke og ærter i olien.', 'Skub det til side, og rør æggene.', 'Kom risene i, og steg ved høj varme.', 'Vend soja og forårsløg i.']},
{id:'n24-cn-gong-bao-tofu',kat:'Kinesisk',navn:'Tofu med peanuts og chili',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['400 g tofu', '50 g peanuts', '1 peberfrugt', '2 tørrede chili', '3 spsk sojasovs', '1 spsk eddike', '1 tsk sukker', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg tofuen gylden.', 'Tilsæt chili og peberfrugt.', 'Rør soja, eddike og sukker i, og drys peanuts over.']},
{id:'n24-cn-and-hoisin',kat:'Kinesisk',navn:'And med hoisinsovs i pandekager',foto:'',tid:40,portioner:4,tags:[],
 ing:['2 andebryster', '12 små pandekager (kinesiske)', '4 spsk hoisinsovs', '1 agurk', '4 forårsløg'],
 trin:['Steg andebrysterne med skindet nedad i 8 min., vend, og steg 6 min. Lad dem hvile.', 'Skær kødet i tynde skiver.', 'Varm pandekagerne.', 'Fyld dem med hoisin, and, agurk og forårsløg.']},
{id:'n24-cn-sursod-rejer',kat:'Kinesisk',navn:'Sursøde rejer med ris',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g rejer', '1 peberfrugt', '1 løg', '1 dåse ananas', '4 spsk ketchup', '2 spsk eddike', '1 spsk sukker', '1 tsk maizena', '200 g ris'],
 trin:['Kog risene.', 'Steg løg og peberfrugt.', 'Tilsæt ananas, ketchup, eddike, sukker og maizena i lidt vand.', 'Kom rejerne i, og varm dem.']},
{id:'n24-cn-kylling-cashew-kina',kat:'Kinesisk',navn:'Kylling med bambusskud og vandkastanjer',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g kyllingebryst', '1 dåse bambusskud', '1 dåse vandkastanjer', '1 peberfrugt', '3 spsk sojasovs', '1 spsk østerssovs', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kyllingen.', 'Tilsæt bambusskud, vandkastanjer og peberfrugt.', 'Vend soja og østerssovs i.']},
{id:'n24-cn-hot-sour',kat:'Kinesisk',navn:'Stærk og syrlig suppe (hot and sour)',foto:'',tid:30,portioner:4,tags:[],
 ing:['200 g svinekød i strimler', '200 g champignon', '100 g tofu', '1,2 l hønsebouillon', '3 spsk sojasovs', '3 spsk eddike', '1 tsk chili', '2 spsk maizena', '1 æg', 'forårsløg'],
 trin:['Kog bouillon med soja, eddike og chili.', 'Kom kød, svampe og tofu i, og kog 5 min.', 'Jævn med maizena i vand.', 'Rør ægget i som tråde, og drys forårsløg over.']},
{id:'n24-cn-agurk-salat',kat:'Kinesisk',navn:'Kinesisk agurkesalat med hvidløg',foto:'',tid:10,portioner:4,tags:['vegetar', 'hurtig', 'billig'],
 ing:['2 agurker', '2 fed hvidløg', '2 spsk sojasovs', '1 spsk eddike', '1 tsk sukker', '1 tsk sesamolie'],
 trin:['Slå agurkerne let med en kniv, og skær dem i stykker.', 'Rør hvidløg, soja, eddike, sukker og sesamolie.', 'Vend agurken i dressingen.']},
{id:'n24-cn-svin-ingefaer',kat:'Kinesisk',navn:'Svinekød med ingefær og forårsløg',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g svinekød i strimler', '1 stk ingefær', '1 bundt forårsløg', '3 spsk sojasovs', '1 spsk honning', '200 g ris', '1 spsk olie'],
 trin:['Kog risene.', 'Steg kødet ved høj varme.', 'Tilsæt ingefær og forårsløg.', 'Vend soja og honning i.']},
{id:'n24-cn-aeggeblomst',kat:'Kinesisk',navn:'Ægblomstsuppe',foto:'',tid:15,portioner:4,tags:['hurtig', 'billig'],
 ing:['1,2 l hønsebouillon', '2 æg', '2 spsk maizena', '2 forårsløg', '1 spsk sojasovs'],
 trin:['Kog bouillonen op med soja.', 'Rør maizena ud i lidt vand, og rør det i.', 'Pisk æggene, og hæld dem langsomt i, mens du rører.', 'Drys forårsløg over.']},
{id:'n24-cn-broccoli-hvidlog',kat:'Kinesisk',navn:'Broccoli med hvidløg og østerssovs',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['2 broccoli', '3 fed hvidløg', '3 spsk østerssovs', '1 spsk olie'],
 trin:['Kog broccolien i 2 min.', 'Steg hvidløg i olie.', 'Vend broccoli og østerssovs i.']},
{id:'n24-d-aeblekage-ovn',kat:'Kage & dessert',navn:'Lun æblecrumble med vaniljeis',foto:'',tid:45,portioner:4,tags:[],
 ing:['1 kg æbler', '2 spsk sukker', '1 tsk kanel', '100 g hvedemel', '100 g havregryn', '100 g smør', '75 g brun farin', 'vaniljeis'],
 trin:['Tænd ovnen på 200 grader.', 'Skær æblerne i stykker, og vend dem i sukker og kanel i et fad.', 'Smuldr mel, havregryn, smør og farin til en dej, og fordel over.', 'Bag i 30 min., og servér med is.']},
{id:'n24-d-chokolade-fondant',kat:'Kage & dessert',navn:'Lun chokoladekage med flydende midte',foto:'',tid:25,portioner:4,tags:[],
 ing:['100 g mørk chokolade', '100 g smør', '2 æg', '2 æggeblommer', '75 g sukker', '2 spsk hvedemel'],
 trin:['Tænd ovnen på 220 grader, og smør 4 små forme.', 'Smelt chokolade og smør.', 'Pisk æg, blommer og sukker, og rør chokolade og mel i.', 'Bag i 8–9 min., og vend dem ud på en tallerken.']},
{id:'n24-d-cheesecake',kat:'Kage & dessert',navn:'Nem ostekage uden bagning',foto:'',tid:30,portioner:4,tags:[],
 ing:['200 g digestive-kiks', '75 g smør', '400 g flødeost', '2 dl piskefløde', '75 g flormelis', '1 citron', '300 g bær'],
 trin:['Knus kiksene, rør dem med smeltet smør, og tryk dem i en form.', 'Pisk flødeost, flormelis og citron.', 'Pisk fløden, og vend den i.', 'Fordel over bunden, og stil på køl i 4 timer. Pynt med bær.']},
{id:'n24-d-brombaer-trifli',kat:'Kage & dessert',navn:'Brombærtrifli med makroner',foto:'',tid:20,portioner:4,tags:[],
 ing:['300 g brombær', '100 g makroner', '3 dl piskefløde', '2 dl vaniljecreme', '2 spsk sukker'],
 trin:['Varm bærrene med sukker.', 'Knus makronerne i glas.', 'Kom bær over.', 'Top med flødeskum vendt med vaniljecreme.']},
{id:'n24-d-is-hjemmelavet',kat:'Kage & dessert',navn:'Hjemmelavet vaniljeis',foto:'',tid:20,portioner:4,tags:[],
 ing:['4 æggeblommer', '100 g sukker', '4 dl piskefløde', '1 tsk vaniljesukker'],
 trin:['Pisk æggeblommer, sukker og vanilje hvidt.', 'Pisk fløden let, og vend den i.', 'Hæld i en bøtte, og frys i 5 timer.', 'Rør rundt et par gange undervejs.']},
{id:'n24-d-pandekager-is',kat:'Kage & dessert',navn:'Pandekager med is og chokoladesovs',foto:'',tid:30,portioner:4,tags:[],
 ing:['1 portion pandekager', '1 l vaniljeis', '100 g mørk chokolade', '1 dl fløde'],
 trin:['Bag pandekagerne.', 'Varm chokolade og fløde til en sovs.', 'Fold pandekagerne om en kugle is.', 'Hæld chokoladesovs over.']},
{id:'n24-d-frugtspyd',kat:'Kage & dessert',navn:'Frugtspyd med chokolade',foto:'',tid:15,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['2 bananer', '250 g jordbær', '200 g vindruer', '1 æble', '100 g mørk chokolade', 'træspyd'],
 trin:['Skær frugten i stykker.', 'Sæt dem på spyd.', 'Smelt chokoladen.', 'Dryp chokolade over spyddene.']},
{id:'n24-d-rabarberkage',kat:'Kage & dessert',navn:'Rabarbertrifli med vaniljecreme',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g rabarber', '100 g sukker', '100 g makroner', '3 dl piskefløde', '2 dl vaniljecreme'],
 trin:['Kog rabarberne med sukker til kompot, og lad den køle.', 'Knus makronerne i glas.', 'Kom kompot over.', 'Top med flødeskum og vaniljecreme.']},
{id:'n24-d-chokolademousse-hvid',kat:'Kage & dessert',navn:'Hvid chokolademousse med hindbær',foto:'',tid:30,portioner:4,tags:[],
 ing:['150 g hvid chokolade', '3 dl piskefløde', '200 g hindbær'],
 trin:['Smelt chokoladen med 1 dl fløde.', 'Pisk resten af fløden, og vend chokoladen i.', 'Kom i glas, og stil på køl i 2 timer.', 'Pynt med hindbær.']},
{id:'n24-d-banansplit',kat:'Kage & dessert',navn:'Banansplit',foto:'',tid:10,portioner:4,tags:['hurtig'],
 ing:['4 bananer', '1 l vaniljeis', '2 dl piskefløde', 'chokoladesovs', '50 g hakkede nødder'],
 trin:['Flæk bananerne.', 'Læg is imellem.', 'Top med flødeskum, chokoladesovs og nødder.']},
{id:'n24-d-aeble-ris',kat:'Kage & dessert',navn:'Æblemos med ristet rasp og flødeskum',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['1 kg æbler', '3 spsk sukker', '1 dl rasp', '2 spsk smør', '2 dl piskefløde'],
 trin:['Kog æblerne til mos med sukker.', 'Rist rasp i smør med lidt sukker.', 'Kom mos og rasp i lag i glas.', 'Top med flødeskum.']},
{id:'n24-d-citronmaane',kat:'Kage & dessert',navn:'Citronmousse',foto:'',tid:25,portioner:4,tags:[],
 ing:['3 æg', '100 g sukker', '2 citroner', '3 blade husblas', '2 dl piskefløde'],
 trin:['Pisk æggeblommer og sukker, og rør citron i.', 'Smelt opblødt husblas, og rør den i.', 'Vend pisket fløde og stive æggehvider i.', 'Stil på køl i 3 timer.']},
{id:'n24-d-jordbaer-flode',kat:'Kage & dessert',navn:'Jordbær med flødeskum',foto:'',tid:10,portioner:4,tags:['hurtig'],
 ing:['500 g jordbær', '2 dl piskefløde', '1 spsk sukker'],
 trin:['Skyl og halver jordbærrene.', 'Pisk fløden med sukker.', 'Servér sammen.']},
{id:'n24-d-crepes',kat:'Kage & dessert',navn:'Crêpes med sukker og citron',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['125 g hvedemel', '3 dl mælk', '2 æg', '1 spsk smeltet smør', 'sukker', 'citron'],
 trin:['Pisk mel, mælk, æg og smør til en tynd dej.', 'Steg meget tynde pandekager.', 'Drys sukker over, og pres citron på.', 'Fold dem i trekanter.']},
{id:'n24-a-kogt-torsk',kat:'Danske klassikere',navn:'Kogt torsk med kartofler og sennepssovs',foto:'',tid:35,portioner:4,tags:[],
 ing:['600 g torsk', '1 kg kartofler', '2 spsk smør', '2 spsk mel', '4 dl mælk', '2 spsk sennep', '2 kogte æg', 'persille', 'salt'],
 trin:['Kog kartoflerne.', 'Pocher torsken i let saltet vand i 8 min.', 'Lav sovs af smør, mel og mælk, og rør sennep i.', 'Servér med hakket æg og persille.']},
{id:'n24-a-oksesteg-sovs',kat:'Danske klassikere',navn:'Oksesteg med brun sovs og waldorfsalat',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 kg oksesteg (tyksteg)', '2 spsk smør', '4 dl bouillon', '1 dl fløde', '1 spsk mel', '1 kg kartofler', '1 portion waldorfsalat', 'salt', 'peber'],
 trin:['Brun stegen, og steg den i ovnen ved 160 grader til 58 grader indeni (ca. 1 time).', 'Lad den hvile 15 min.', 'Lav sovs af skyen, bouillon, mel og fløde.', 'Servér med kartofler og waldorfsalat.']},
{id:'n24-a-kylling-agurk',kat:'Danske klassikere',navn:'Stegt kylling med agurkesalat og kartofler',foto:'',tid:75,portioner:4,tags:[],
 ing:['1 kylling', '2 spsk smør', '1 bundt persille', '1 kg kartofler', '1 agurk', '1 dl eddike', '2 spsk sukker', '1 dl fløde', 'salt'],
 trin:['Fyld kyllingen med persille og smør, og steg den ved 200 grader i 1 time.', 'Snit agurken, og læg den i eddike og sukker.', 'Kog kartoflerne.', 'Lav sovs af skyen og fløde.']},
{id:'n24-a-hvid-labskovs',kat:'Danske klassikere',navn:'Hvid labskovs',foto:'',tid:90,portioner:4,tags:[],
 ing:['600 g oksekød i tern', '1 kg kartofler', '2 løg', '2 laurbærblade', '1 l vand', '2 spsk smør', 'purløg', 'rødbeder', 'rugbrød', 'salt', 'peber'],
 trin:['Kog kødet med løg og laurbær i 1 time.', 'Kom kartofler i tern i, og kog til de går i stykker.', 'Rør godt, og smag til.', 'Servér med smør, purløg, rødbeder og rugbrød.']},
{id:'n24-a-boller-rejer',kat:'Danske klassikere',navn:'Fiskefrikadeller med rejesovs',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g fiskefars', '1 løg', '2 spsk smør', '2 spsk mel', '3 dl mælk', '200 g rejer', 'dild', '1 kg kartofler'],
 trin:['Form og steg fiskefrikadeller.', 'Lav sovs af smør, mel og mælk.', 'Kom rejer og dild i sovsen.', 'Servér med kartofler.']},
{id:'n24-a-svensk-poelseret',kat:'Danske klassikere',navn:'Svensk pølseret',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['6 pølser', '1 løg', '2 dl madlavningsfløde', '2 spsk tomatpuré', '1 tsk paprika', '200 g ris'],
 trin:['Kog risene.', 'Steg pølser i skiver og løg.', 'Rør fløde, tomatpuré og paprika i.', 'Kog op, og servér med ris.']},
{id:'n24-a-frikadeller-selleri',kat:'Danske klassikere',navn:'Frikadeller med stuvet hvidkål',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['500 g hakket svinekød', '1 æg', '1 løg', '3 spsk mel', '1 dl mælk', '½ hvidkål', '2 spsk smør', '2 spsk mel', '4 dl mælk', '1 kg kartofler', 'muskatnød'],
 trin:['Rør og steg frikadeller.', 'Kog kål og kartofler.', 'Lav hvid sovs, og vend kålen i med muskat.', 'Servér sammen.']},
{id:'n24-a-karbonader',kat:'Danske klassikere',navn:'Karbonader med ærter og gulerødder',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g hakket svinekød', '1 æg', '1 dl rasp', '2 spsk smør', '300 g ærter og gulerødder', '1 kg kartofler', 'salt', 'peber'],
 trin:['Kog kartoflerne og grøntsagerne.', 'Form 4 karbonader med salt og peber.', 'Vend dem i æg og rasp, og steg dem i smør.', 'Hæld smørret over ved servering.']},
{id:'n24-a-moerbradgryde',kat:'Danske klassikere',navn:'Mørbradgryde med ris',foto:'',tid:35,portioner:4,tags:[],
 ing:['1 svinemørbrad', '250 g champignon', '1 løg', '2,5 dl madlavningsfløde', '1 spsk tomatpuré', '1 tsk paprika', '200 g ris'],
 trin:['Kog risene.', 'Skær mørbraden i skiver, og brun dem.', 'Tilsæt løg og svampe.', 'Rør fløde, tomatpuré og paprika i, og simr 10 min.']},
{id:'n24-a-hakkeboef-spejlaeg',kat:'Danske klassikere',navn:'Hakkebøf med spejlæg og bløde løg',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '4 æg', '3 løg', '2 spsk smør', '1 kg kartofler', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Steg løgene bløde.', 'Steg 4 bøffer.', 'Steg spejlæg, og læg dem ovenpå.']},
{id:'n24-a-skidne-aeg',kat:'Danske klassikere',navn:'Skidne æg med sennepssovs',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['8 æg', '2 spsk smør', '2 spsk mel', '4 dl mælk', '2 spsk sennep', 'purløg', 'rugbrød'],
 trin:['Kog æggene i 8 min.', 'Lav en hvid sovs, og rør sennep i.', 'Halver æggene, og læg dem i sovsen.', 'Drys purløg over, og servér med rugbrød.']},
{id:'n24-a-rodspaette-remoulade',kat:'Danske klassikere',navn:'Paneret rødspætte med remoulade',foto:'',tid:30,portioner:4,tags:[],
 ing:['4 rødspættefileter', '1 æg', '1 dl rasp', '3 spsk smør', '1 kg kartofler', 'remoulade', 'citron'],
 trin:['Kog kartoflerne.', 'Vend fisken i æg og rasp.', 'Steg i smør 3 min. på hver side.', 'Servér med remoulade og citron.']},
{id:'n24-a-kogt-hamburgerryg',kat:'Danske klassikere',navn:'Hamburgerryg med flødekartofler og grønne bønner',foto:'',tid:70,portioner:4,tags:[],
 ing:['1 kg hamburgerryg', '1 kg kartofler', '3 dl madlavningsfløde', '300 g grønne bønner', '1 fed hvidløg'],
 trin:['Lad ryggen trække i vand i 50 min.', 'Bag kartofler i skiver med fløde og hvidløg ved 200 grader i 45 min.', 'Kog bønnerne.', 'Skær ryggen i skiver.']},
{id:'n24-a-kalvesteg',kat:'Danske klassikere',navn:'Kalvesteg med flødesovs',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 kg kalvesteg', '2 spsk smør', '4 dl bouillon', '2 dl fløde', '1 spsk ribsgelé', '1 kg kartofler', 'agurkesalat'],
 trin:['Brun stegen, og steg den ved 160 grader i ca. 1 time.', 'Kog kartoflerne.', 'Lav sovs af skyen, bouillon, fløde og ribsgelé.', 'Servér med agurkesalat.']},
{id:'n24-a-lever',kat:'Danske klassikere',navn:'Stegt lever med løg og kartofler',foto:'',tid:25,portioner:4,tags:['billig'],
 ing:['500 g svinelever', '2 løg', '3 spsk mel', '2 spsk smør', '2 dl fløde', '1 kg kartofler', 'salt', 'peber'],
 trin:['Kog kartoflerne.', 'Vend leveren i mel med salt og peber.', 'Steg den kort i smør med løg.', 'Hæld fløden ved, og kog op.']},
{id:'n24-a-tarteletter-billig',kat:'Danske klassikere',navn:'Tarteletter med høns og asparges (nem)',foto:'',tid:30,portioner:4,tags:[],
 ing:['8 tarteletter', '1 kogt kylling eller 400 g kyllingekød', '1 dåse asparges', '2 spsk smør', '2 spsk mel', '3 dl mælk'],
 trin:['Varm tarteletterne.', 'Lav sovs af smør, mel, mælk og aspargesvand.', 'Kom kylling og asparges i.', 'Fyld tarteletterne.']},
{id:'n24-a-gullasch-dansk',kat:'Danske klassikere',navn:'Dansk gullasch med kartoffelmos',foto:'fotos/retter/v4/d-gullasch.jpg',tid:120,portioner:4,tags:[],
 ing:['600 g oksekød i tern', '3 løg', '2 spsk paprika', '1 spsk tomatpuré', '5 dl bouillon', '1 dl fløde', '1 kg kartofler', '2 dl mælk'],
 trin:['Brun kødet og løgene.', 'Tilsæt paprika, tomatpuré og bouillon, og simr i 1½ time.', 'Rør fløden i.', 'Servér med kartoffelmos.']},
{id:'n24-a-hoensefrikasse',kat:'Danske klassikere',navn:'Hønsefrikassé med ris',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 høne eller 1 kg kyllingelår', '3 gulerødder', '1 porre', '200 g asparges', '2 spsk smør', '2 spsk mel', '1 dl fløde', '200 g ris'],
 trin:['Kog hønen i 1 time, og pil kødet.', 'Kog grøntsagerne i suppen.', 'Lav sovs af smør, mel, suppe og fløde.', 'Kom kød og grønt i, og servér med ris.']}
]);
Object.assign(CA_PRIS,{"n24-cn-foraarsruller": 32.0, "n24-cn-wonton-suppe": 30.0, "n24-cn-dumplings": 28.0, "n24-cn-kylling-sesam": 32.0, "n24-cn-sod-sur-kylling": 30.0, "n24-cn-oksekod-sortbonne": 42.0, "n24-cn-chop-suey": 28.0, "n24-cn-ris-kinesisk": 18.0, "n24-cn-gong-bao-tofu": 22.0, "n24-cn-and-hoisin": 70.0, "n24-cn-sursod-rejer": 38.0, "n24-cn-kylling-cashew-kina": 34.0, "n24-cn-hot-sour": 22.0, "n24-cn-agurk-salat": 8.0, "n24-cn-svin-ingefaer": 28.0, "n24-cn-aeggeblomst": 10.0, "n24-cn-broccoli-hvidlog": 12.0, "n24-d-aeblekage-ovn": 24.0, "n24-d-chokolade-fondant": 28.0, "n24-d-cheesecake": 40.0, "n24-d-brombaer-trifli": 32.0, "n24-d-is-hjemmelavet": 24.0, "n24-d-pandekager-is": 26.0, "n24-d-frugtspyd": 20.0, "n24-d-rabarberkage": 22.0, "n24-d-chokolademousse-hvid": 30.0, "n24-d-banansplit": 22.0, "n24-d-aeble-ris": 16.0, "n24-d-citronmaane": 22.0, "n24-d-jordbaer-flode": 28.0, "n24-d-crepes": 10.0, "n24-a-kogt-torsk": 50.0, "n24-a-oksesteg-sovs": 70.0, "n24-a-kylling-agurk": 40.0, "n24-a-hvid-labskovs": 40.0, "n24-a-boller-rejer": 38.0, "n24-a-svensk-poelseret": 20.0, "n24-a-frikadeller-selleri": 30.0, "n24-a-karbonader": 32.0, "n24-a-moerbradgryde": 52.0, "n24-a-hakkeboef-spejlaeg": 36.0, "n24-a-skidne-aeg": 14.0, "n24-a-rodspaette-remoulade": 46.0, "n24-a-kogt-hamburgerryg": 50.0, "n24-a-kalvesteg": 80.0, "n24-a-lever": 22.0, "n24-a-tarteletter-billig": 38.0, "n24-a-gullasch-dansk": 44.0, "n24-a-hoensefrikasse": 40.0});
// Version 60
STD_OPSKRIFTER.push(...[
{id:'n24-it-lasagne',kat:'Italien',navn:'Lasagne al forno',foto:'fotos/retter/lasagne.jpg',tid:90,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '1 løg', '2 gulerødder', '2 dåser hakkede tomater', '12 lasagneplader', '50 g smør', '50 g mel', '6 dl mælk', '100 g parmesan', 'salt', 'peber'],
 trin:['Brun kød, løg og revne gulerødder, tilsæt tomat, og simr 30 min.', 'Lav béchamel af smør, mel og mælk.', 'Læg plader, kødsovs og béchamel i lag i et fad, og drys parmesan på.', 'Bag ved 200 grader i 40 min.']},
{id:'n24-it-risotto-milanese',kat:'Italien',navn:'Risotto alla milanese med safran',foto:'',tid:35,portioner:4,tags:[],
 ing:['300 g risottoris', '1 løg', '1 l hønsebouillon', '1 knivspids safran', '50 g smør', '60 g parmesan', '1 dl hvidvin eller bouillon'],
 trin:['Svits løg og ris i halvdelen af smørret.', 'Tilsæt vin, og derefter varm bouillon med safran lidt ad gangen i 18 min.', 'Rør resten af smørret og parmesan i.', 'Lad den hvile 2 min.']},
{id:'n24-it-osso-buco',kat:'Italien',navn:'Osso buco med gremolata',foto:'',tid:150,portioner:4,tags:[],
 ing:['4 skiver kalveskank', '2 spsk mel', '1 løg', '2 gulerødder', '1 dåse hakkede tomater', '3 dl bouillon', '1 citron', '1 fed hvidløg', 'persille', '2 spsk olie'],
 trin:['Vend kødet i mel, og brun det i olie.', 'Tilsæt løg, gulerødder, tomat og bouillon, og simr under låg i 2 timer.', 'Hak citronskal, hvidløg og persille til gremolata.', 'Drys gremolata over, og servér med ris eller polenta.']},
{id:'n24-it-saltimbocca',kat:'Italien',navn:'Saltimbocca med salvie og skinke',foto:'',tid:25,portioner:4,tags:[],
 ing:['4 tynde kalve- eller svineschnitzler', '4 skiver parmaskinke', '8 salvieblade', '2 spsk smør', '1 dl hvidvin eller bouillon', '800 g kartofler'],
 trin:['Kog kartoflerne.', 'Læg salvie og skinke på kødet, og fæstn med en tandstik.', 'Steg i smør 2 min. på hver side.', 'Hæld vin ved, og kog sovsen lidt ind.']},
{id:'n24-it-minestrone',kat:'Italien',navn:'Minestrone med parmesan',foto:'fotos/retter/v4/s-minestrone.jpg',tid:45,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 løg', '2 gulerødder', '2 stænger selleri', '1 squash', '1 dåse hakkede tomater', '1 dåse hvide bønner', '100 g små pasta', '1,5 l bouillon', 'parmesan'],
 trin:['Svits grøntsagerne i olie.', 'Tilsæt tomat og bouillon, og kog 15 min.', 'Kom bønner og pasta i, og kog til pastaen er mør.', 'Servér med parmesan.']},
{id:'n24-it-bruschetta',kat:'Italien',navn:'Bruschetta med tomat og basilikum',foto:'',tid:15,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['1 baguette', '4 tomater', '1 fed hvidløg', 'basilikum', '3 spsk olivenolie', 'salt'],
 trin:['Skær brødet i skiver, og rist dem.', 'Gnid med hvidløg.', 'Hak tomaterne, og vend dem med basilikum, olie og salt.', 'Kom tomaten på brødet.']},
{id:'n24-it-caprese',kat:'Italien',navn:'Caprese-salat',foto:'',tid:10,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['3 tomater', '2 kugler mozzarella', 'basilikum', '3 spsk olivenolie', 'salt', 'peber'],
 trin:['Skær tomat og mozzarella i skiver.', 'Læg dem skiftevis på et fad.', 'Kom basilikum på.', 'Dryp med olie, salt og peber.']},
{id:'n24-it-pasta-amatriciana',kat:'Italien',navn:'Pasta all\'amatriciana',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g pasta', '150 g bacon', '1 dåse hakkede tomater', '1 løg', '1 tsk chiliflager', '40 g pecorino eller parmesan'],
 trin:['Kog pastaen.', 'Steg bacon og løg.', 'Tilsæt tomat og chili, og kog 10 min.', 'Vend pastaen i, og drys ost over.']},
{id:'n24-it-pasta-cacio',kat:'Italien',navn:'Cacio e pepe',foto:'',tid:15,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['300 g spaghetti', '80 g pecorino eller parmesan', '2 tsk groft peber', '1 spsk smør'],
 trin:['Kog pastaen, og gem 2 dl pastavand.', 'Rist peberet i smørret.', 'Vend pastaen i med revet ost og lidt pastavand, til det bliver cremet.']},
{id:'n24-it-focaccia',kat:'Italien',navn:'Focaccia med rosmarin',foto:'',tid:120,portioner:4,tags:['vegetar'],
 ing:['25 g gær', '4 dl lunkent vand', '1 tsk salt', '4 spsk olivenolie', '600 g hvedemel', 'rosmarin', 'flagesalt'],
 trin:['Rør gær, vand, salt, olie og mel til en blød dej, og lad den hæve 1 time.', 'Tryk den ud på en bradepande med olie.', 'Lav huller med fingrene, og kom olie, rosmarin og salt på.', 'Bag ved 220 grader i 20 min.']},
{id:'n24-in-tikka-masala',kat:'Indien',navn:'Kylling tikka masala',foto:'',tid:45,portioner:4,tags:[],
 ing:['600 g kyllingebryst', '2 dl yoghurt', '2 tsk garam masala', '1 løg', '2 fed hvidløg', '1 stk ingefær', '1 dåse hakkede tomater', '2 dl madlavningsfløde', '200 g basmatiris', '1 spsk olie'],
 trin:['Vend kyllingen i yoghurt og halvdelen af garam masala, og steg den.', 'Svits løg, hvidløg, ingefær og resten af krydderiet.', 'Tilsæt tomat og fløde, og kog 10 min.', 'Kom kyllingen i, og servér med ris.']},
{id:'n24-in-dal',kat:'Indien',navn:'Dal med røde linser og naan',foto:'fotos/retter/dhal.jpg',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['250 g røde linser', '1 løg', '2 fed hvidløg', '1 tsk gurkemeje', '1 tsk spidskommen', '1 dåse hakkede tomater', '4 naanbrød', '1 spsk olie'],
 trin:['Svits løg, hvidløg og krydderier.', 'Tilsæt linser, tomat og 7 dl vand.', 'Kog 20 min., til linserne er møre.', 'Servér med varmt naan.']},
{id:'n24-in-palak-paneer',kat:'Indien',navn:'Palak paneer (spinat med ost)',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['450 g frossen spinat', '250 g paneer eller halloumi', '1 løg', '2 fed hvidløg', '1 stk ingefær', '1 tsk garam masala', '1 dl fløde', '200 g ris'],
 trin:['Steg osten i tern gylden.', 'Svits løg, hvidløg, ingefær og garam masala.', 'Tilsæt spinaten, og blend den groft med fløden.', 'Kom osten i, og servér med ris.']},
{id:'n24-in-chana',kat:'Indien',navn:'Chana masala (kikærtegryde)',foto:'fotos/retter/v4/s-chana.jpg',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['2 dåser kikærter', '1 løg', '2 fed hvidløg', '1 stk ingefær', '2 tsk garam masala', '1 dåse hakkede tomater', '200 g ris', 'koriander'],
 trin:['Svits løg, hvidløg og ingefær.', 'Tilsæt krydderier og tomat.', 'Kom kikærterne i, og simr 15 min.', 'Servér med ris og koriander.']},
{id:'n24-in-biryani',kat:'Indien',navn:'Kylling-biryani',foto:'',tid:60,portioner:4,tags:[],
 ing:['500 g kyllingelår uden ben', '300 g basmatiris', '2 løg', '2 dl yoghurt', '2 tsk garam masala', '1 tsk gurkemeje', '1 knivspids safran', '6 dl hønsebouillon', '2 spsk olie'],
 trin:['Steg løgene brune, og tag halvdelen af.', 'Brun kyllingen med krydderier, og rør yoghurt i.', 'Kom ris og bouillon over, læg låg på, og kog ved svag varme i 20 min.', 'Drys de stegte løg over.']},
{id:'n24-in-aloo-gobi',kat:'Indien',navn:'Aloo gobi (kartofler og blomkål)',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['500 g kartofler', '1 blomkål', '1 løg', '1 tsk gurkemeje', '1 tsk spidskommen', '1 tsk garam masala', '1 dåse hakkede tomater', '2 spsk olie'],
 trin:['Svits løg og krydderier i olie.', 'Tilsæt kartofler og blomkål i stykker.', 'Kom tomat og 1 dl vand i, og simr under låg i 20 min.', 'Servér med naan.']},
{id:'n24-in-raita',kat:'Indien',navn:'Raita med agurk og mynte',foto:'',tid:10,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['3 dl yoghurt', '½ agurk', 'mynte', '½ tsk spidskommen', 'salt'],
 trin:['Riv agurken.', 'Rør med yoghurt, hakket mynte, spidskommen og salt.']},
{id:'n24-in-naan',kat:'Indien',navn:'Hjemmelavet naan',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['10 g gær', '1 dl lunken mælk', '1 dl yoghurt', '1 tsk salt', '300 g hvedemel', '2 spsk smør', '1 fed hvidløg'],
 trin:['Rør en dej af gær, mælk, yoghurt, salt og mel, og lad den hæve 40 min.', 'Del i 6, og rul dem ovale.', 'Steg dem på en tør, varm pande 1–2 min. på hver side.', 'Pensl med smør og hvidløg.']},
{id:'n24-th-groen-karry-kylling',kat:'Thailand',navn:'Grøn karry med kylling',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '2 spsk grøn karrypasta', '1 dåse kokosmælk', '200 g sukkerærter', '1 peberfrugt', '1 spsk fiskesovs', '1 lime', 'basilikum', '200 g jasminris'],
 trin:['Kog risene.', 'Varm karrypastaen, og rør kokosmælk i.', 'Kom kylling og grøntsager i, og kog 8 min.', 'Smag til med fiskesovs og lime, og drys basilikum over.']},
{id:'n24-th-tom-kha',kat:'Thailand',navn:'Tom kha gai (kokossuppe med kylling)',foto:'',tid:30,portioner:4,tags:[],
 ing:['400 g kyllingebryst', '1 dåse kokosmælk', '7 dl hønsebouillon', '1 stk ingefær', '2 stængler citrongræs', '200 g champignon', '2 spsk fiskesovs', '2 limefrugter', 'koriander'],
 trin:['Kog bouillon med ingefær og citrongræs i 10 min.', 'Kom kokosmælk, kylling i skiver og svampe i.', 'Kog 8 min.', 'Smag til med fiskesovs og lime, og drys koriander over.']},
{id:'n24-th-massaman',kat:'Thailand',navn:'Massaman-karry med oksekød og kartofler',foto:'',tid:90,portioner:4,tags:[],
 ing:['600 g oksekød i tern', '3 spsk massaman-karrypasta', '1 dåse kokosmælk', '500 g kartofler', '1 løg', '50 g peanuts', '1 spsk fiskesovs', '200 g ris'],
 trin:['Brun kødet, og rør karrypastaen i.', 'Tilsæt kokosmælk og 2 dl vand, og simr 1 time.', 'Kom kartofler og løg i, og kog 25 min.', 'Drys peanuts over, og servér med ris.']},
{id:'n24-th-larb',kat:'Thailand',navn:'Larb (krydret kyllingesalat)',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g hakket kylling', '2 limefrugter', '2 spsk fiskesovs', '1 rødløg', 'mynte', 'koriander', '1 chili', 'salatblade'],
 trin:['Steg kyllingen uden fedt.', 'Vend den med lime, fiskesovs, løg, chili og urter.', 'Servér i salatblade.']},
{id:'n24-th-papaya-salat',kat:'Thailand',navn:'Thai-salat med gulerod og peanuts',foto:'',tid:15,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['4 gulerødder', '1 agurk', '200 g cherrytomater', '50 g peanuts', '2 limefrugter', '2 spsk sojasovs', '1 tsk sukker', '1 chili'],
 trin:['Riv gulerødder og agurk i strimler.', 'Rør lime, soja, sukker og chili til dressing.', 'Vend det hele med tomater.', 'Drys peanuts over.']},
{id:'n24-th-satay',kat:'Thailand',navn:'Kyllingespyd med satay-sovs',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 tsk karry', '3 spsk peanutbutter', '1 dl kokosmælk', '2 spsk sojasovs', '1 lime', '200 g ris', 'træspyd'],
 trin:['Skær kyllingen i strimler, krydr med karry, og sæt dem på spyd.', 'Steg spyddene 8–10 min.', 'Varm peanutbutter, kokosmælk, soja og lime til en sovs.', 'Servér med ris og sovs.']},
{id:'n24-jp-teriyaki-laks',kat:'Japan',navn:'Teriyakilaks med ris og edamame',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g laks', '4 spsk teriyakisovs', '200 g sushiris', '200 g frosne edamamebønner', '1 spsk sesamfrø'],
 trin:['Kog risene.', 'Steg laksen 3 min. på hver side, og hæld teriyaki over.', 'Kog edamame i 3 min.', 'Drys sesam over.']},
{id:'n24-jp-ramen',kat:'Japan',navn:'Nem ramen med æg og svinekød',foto:'',tid:35,portioner:4,tags:[],
 ing:['250 g ramennudler', '1,2 l hønsebouillon', '3 spsk sojasovs', '1 spsk miso', '300 g svinekød i skiver', '4 æg', '2 forårsløg', '1 pak choi'],
 trin:['Kog æggene i 6½ min., og pil dem.', 'Kog bouillon med soja og miso.', 'Steg kødet, og kog nudler og pak choi.', 'Kom det hele i skåle med halverede æg og forårsløg.']},
{id:'n24-jp-sushi-bowl',kat:'Japan',navn:'Sushi-skål med laks og avocado',foto:'',tid:30,portioner:4,tags:[],
 ing:['200 g sushiris', '2 spsk riseddike', '300 g røget laks', '1 avocado', '1 agurk', '2 spsk sojasovs', '1 spsk sesamfrø', 'nori'],
 trin:['Kog risene, og vend dem med riseddike.', 'Skær laks, avocado og agurk.', 'Fordel i skåle.', 'Dryp med soja, og drys sesam og nori over.']},
{id:'n24-jp-yakitori',kat:'Japan',navn:'Yakitori-kyllingespyd',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g kyllingelår uden ben', '4 forårsløg', '4 spsk sojasovs', '2 spsk honning', '1 spsk riseddike', '200 g ris', 'træspyd'],
 trin:['Skær kylling og forårsløg i stykker, og sæt dem på spyd.', 'Kog soja, honning og eddike til en sirup.', 'Steg spyddene, og pensl dem med siruppen.', 'Servér med ris.']},
{id:'n24-jp-miso-suppe',kat:'Japan',navn:'Misosuppe med tofu',foto:'',tid:15,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['1 l vand', '3 spsk miso', '200 g tofu', '2 forårsløg', '1 spsk tørret tang (wakame)'],
 trin:['Varm vandet uden at koge.', 'Rør misoen ud.', 'Kom tofu i tern og tang i.', 'Drys forårsløg over.']},
{id:'n24-gr-moussaka',kat:'Grækenland',navn:'Græsk moussaka',foto:'',tid:90,portioner:4,tags:[],
 ing:['2 auberginer', '500 g hakket lam eller okse', '1 løg', '1 dåse hakkede tomater', '1 tsk kanel', '50 g smør', '50 g mel', '5 dl mælk', '1 æg', '50 g parmesan'],
 trin:['Steg auberginskiver gyldne.', 'Brun kød og løg, og tilsæt tomat og kanel.', 'Lav béchamel, og rør ægget i.', 'Læg i lag, og bag ved 180 grader i 40 min.']},
{id:'n24-gr-souvlaki',kat:'Grækenland',navn:'Souvlaki med pita og tzatziki',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g svinekød i tern', '1 citron', '2 tsk oregano', '3 spsk olivenolie', '4 pitabrød', '2 dl tzatziki', '2 tomater', '1 rødløg'],
 trin:['Vend kødet i citron, oregano og olie, og sæt det på spyd.', 'Steg spyddene 10 min.', 'Varm pitabrødene.', 'Servér med tzatziki, tomat og løg.']},
{id:'n24-gr-spanakopita',kat:'Grækenland',navn:'Spanakopita (spinat- og fetatærte)',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['450 g frossen spinat', '200 g feta', '2 æg', '1 løg', '8 plader filodej', '50 g smør'],
 trin:['Tø spinaten op, og pres vandet ud.', 'Rør spinat, feta, æg og hakket løg.', 'Læg halvdelen af filodejen i et fad, pensl med smør, kom fyldet på, og dæk med resten.', 'Bag ved 190 grader i 35 min.']},
{id:'n24-gr-gyros',kat:'Grækenland',navn:'Gyros i pita',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g svinekød i strimler', '2 tsk gyroskrydderi', '4 pitabrød', '2 dl tzatziki', '2 tomater', '1 rødløg', '300 g pommes frites'],
 trin:['Bag pommes frites.', 'Steg kødet med krydderi.', 'Fyld pitabrødene med kød, tomat, løg, tzatziki og pommes frites.']},
{id:'n24-gr-bagte-feta',kat:'Grækenland',navn:'Bagt feta med tomat og oliven',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['200 g feta', '300 g cherrytomater', '50 g oliven', '1 tsk oregano', '2 spsk olivenolie', 'brød'],
 trin:['Tænd ovnen på 200 grader.', 'Læg fetaen i et fad med tomater og oliven.', 'Drys oregano og olie over.', 'Bag i 20 min., og servér med brød.']},
{id:'n24-me-shawarma',kat:'Mellemøsten',navn:'Kylling-shawarma med hvidløgsdressing',foto:'',tid:35,portioner:4,tags:[],
 ing:['600 g kyllingelår uden ben', '2 tsk spidskommen', '1 tsk paprika', '1 tsk gurkemeje', '1 citron', '4 pitabrød', '2 dl yoghurt', '1 fed hvidløg', 'salat', 'tomat'],
 trin:['Vend kyllingen i krydderier og citron, og steg eller bag den.', 'Skær den i strimler.', 'Rør yoghurt med hvidløg.', 'Fyld pitabrødene med kylling, salat, tomat og dressing.']},
{id:'n24-me-shakshuka',kat:'Mellemøsten',navn:'Shakshuka med brød',foto:'fotos/retter/shakshuka.jpg',tid:25,portioner:4,tags:['vegetar', 'billig'],
 ing:['6 æg', '2 dåser hakkede tomater', '1 løg', '2 peberfrugter', '1 tsk spidskommen', '1 tsk paprika', 'brød'],
 trin:['Svits løg og peberfrugt med krydderier.', 'Tilsæt tomat, og kog 10 min.', 'Lav huller, og slå æggene ud.', 'Læg låg på, og kog 6–8 min.']},
{id:'n24-me-kofta',kat:'Mellemøsten',navn:'Lammekofta med bulgur',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g hakket lam', '1 løg', '2 tsk spidskommen', '1 tsk kanel', 'persille', '200 g bulgur', '2 dl yoghurt', 'salt'],
 trin:['Rør kød, løg, krydderier, persille og salt.', 'Form aflange pølser, og steg dem 8–10 min.', 'Kog bulguren.', 'Servér med yoghurt.']},
{id:'n24-me-mujaddara',kat:'Mellemøsten',navn:'Mujaddara (linser, ris og stegte løg)',foto:'',tid:45,portioner:4,tags:['vegetar', 'billig'],
 ing:['150 g grønne linser', '150 g ris', '3 løg', '1 tsk spidskommen', '3 spsk olie', 'yoghurt'],
 trin:['Kog linserne i 15 min., tilsæt ris og vand, og kog 15 min. mere.', 'Steg løgene i skiver mørkebrune i olie.', 'Vend spidskommen i ris og linser.', 'Kom løgene ovenpå, og servér med yoghurt.']},
{id:'n24-me-fattoush',kat:'Mellemøsten',navn:'Fattoush-salat med ristet brød',foto:'',tid:20,portioner:4,tags:['vegetar', 'let'],
 ing:['2 pitabrød', '1 hjertesalat', '3 tomater', '1 agurk', '1 rødløg', 'persille', 'mynte', '1 citron', '3 spsk olie'],
 trin:['Rist pitabrød i stykker.', 'Skær grøntsagerne.', 'Bland med urter, citron og olie.', 'Vend brødet i lige før servering.']},
{id:'n24-fr-coq-au-vin',kat:'Frankrig',navn:'Coq au vin (kylling i rødvin)',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 kg kyllingelår', '150 g bacon', '250 g champignon', '10 perleløg', '2 gulerødder', '5 dl rødvin eller bouillon', '2 spsk mel', '1 tsk timian'],
 trin:['Brun kylling og bacon.', 'Tilsæt løg, gulerødder og svampe, og drys mel over.', 'Hæld vin og timian ved, og simr under låg i 1 time.', 'Servér med kartoffelmos.']},
{id:'n24-fr-ratatouille',kat:'Frankrig',navn:'Ratatouille på fransk',foto:'fotos/retter/v4/s-ratatouille.jpg',tid:60,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 aubergine', '2 squash', '2 peberfrugter', '1 løg', '3 tomater', '2 fed hvidløg', '3 spsk olivenolie', 'timian'],
 trin:['Skær grøntsagerne i tern.', 'Steg dem hver for sig i olie.', 'Kom alt sammen med tomat og timian.', 'Simr 20 min.']},
{id:'n24-fr-quiche',kat:'Frankrig',navn:'Quiche lorraine',foto:'fotos/retter/taerte.jpg',tid:60,portioner:4,tags:[],
 ing:['1 færdig tærtebund', '200 g bacon', '1 løg', '4 æg', '2 dl fløde', '1 dl mælk', '100 g gruyère eller revet ost', 'muskat'],
 trin:['Tænd ovnen på 200 grader.', 'Steg bacon og løg, og fordel i bunden.', 'Pisk æg, fløde, mælk, ost og muskat, og hæld over.', 'Bag i 35 min.']},
{id:'n24-fr-croque-madame',kat:'Frankrig',navn:'Croque madame',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['8 skiver toastbrød', '4 skiver skinke', '150 g revet ost', '4 æg', '2 spsk smør'],
 trin:['Læg skinke og ost mellem brødet.', 'Steg sandwichene i smør.', 'Steg spejlæg.', 'Læg et æg på hver.']},
{id:'n24-fr-boeuf',kat:'Frankrig',navn:'Boeuf bourguignon',foto:'',tid:180,portioner:4,tags:[],
 ing:['800 g oksebov i tern', '150 g bacon', '2 gulerødder', '250 g champignon', '10 perleløg', '5 dl rødvin eller bouillon', '2 spsk mel', '2 laurbærblade'],
 trin:['Brun kød og bacon.', 'Drys mel over, og tilsæt vin, laurbær og gulerødder.', 'Simr under låg i 2½ time.', 'Kom svampe og løg i de sidste 30 min.']},
{id:'n24-es-paella',kat:'Spanien',navn:'Paella med kylling og rejer',foto:'',tid:50,portioner:4,tags:[],
 ing:['300 g paellaris eller risottoris', '400 g kyllingelår', '200 g rejer', '1 løg', '1 peberfrugt', '200 g ærter', '1 knivspids safran', '1 tsk paprika', '8 dl hønsebouillon', '1 citron'],
 trin:['Brun kyllingen, og tilsæt løg og peberfrugt.', 'Rør ris, safran og paprika i, og hæld bouillonen ved.', 'Kog uden omrøring i 18 min.', 'Kom ærter og rejer på de sidste 5 min., og servér med citron.']},
{id:'n24-es-tortilla',kat:'Spanien',navn:'Tortilla española',foto:'fotos/retter/v7/k-spansk-kartoffeltortilla.jpg',tid:40,portioner:4,tags:['vegetar', 'billig'],
 ing:['800 g kartofler', '1 løg', '6 æg', '1 dl olivenolie', 'salt'],
 trin:['Steg tynde kartoffel- og løgskiver bløde i olien i 20 min.', 'Pisk æggene med salt, og vend kartoflerne i.', 'Hæld det på panden, og steg ved svag varme 8 min.', 'Vend tortillaen, og steg 3 min.']},
{id:'n24-es-gazpacho',kat:'Spanien',navn:'Gazpacho (kold tomatsuppe)',foto:'',tid:15,portioner:4,tags:['vegetar', 'let'],
 ing:['1 kg modne tomater', '1 agurk', '1 rød peberfrugt', '1 fed hvidløg', '3 spsk olivenolie', '1 spsk eddike', '1 skive brød', 'salt'],
 trin:['Skær grøntsagerne i stykker.', 'Blend alt glat.', 'Smag til med salt og eddike.', 'Stil koldt i 1 time.']},
{id:'n24-es-albondigas',kat:'Spanien',navn:'Albóndigas (kødboller i tomatsovs)',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g hakket svine- og oksekød', '1 æg', '3 spsk rasp', '2 fed hvidløg', '1 tsk paprika', '2 dåser hakkede tomater', '1 løg', 'brød'],
 trin:['Rør kød, æg, rasp, hvidløg og paprika, og form boller.', 'Brun dem.', 'Tilsæt løg og tomat, og simr 20 min.', 'Servér med brød.']},
{id:'n24-es-patatas',kat:'Spanien',navn:'Patatas bravas',foto:'',tid:40,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 kg kartofler', '3 spsk olie', '1 dåse hakkede tomater', '1 tsk paprika', '½ tsk chili', '1 dl aioli'],
 trin:['Bag kartoffeltern i olie ved 220 grader i 30 min.', 'Kog tomat, paprika og chili til en tyk sovs.', 'Hæld sovsen over kartoflerne.', 'Servér med aioli.']},
{id:'n24-us-mac-cheese',kat:'USA',navn:'Amerikansk makaroni med ostesovs i ovn',foto:'',tid:40,portioner:4,tags:[],
 ing:['300 g makaroni', '50 g smør', '3 spsk mel', '5 dl mælk', '200 g cheddar', '1 tsk sennep', '1 dl rasp'],
 trin:['Kog makaronien.', 'Lav ostesovs af smør, mel, mælk, cheddar og sennep.', 'Vend makaronien i, kom i et fad, og drys rasp over.', 'Bag ved 200 grader i 20 min.']},
{id:'n24-us-pulled-chicken',kat:'USA',navn:'Trævlet kylling i burgerboller',foto:'',tid:45,portioner:4,tags:[],
 ing:['800 g kyllingelår uden ben', '2 dl barbecuesovs', '1 løg', '8 burgerboller', '¼ hvidkål', '3 spsk mayonnaise'],
 trin:['Kog kyllingen med løg og barbecuesovs under låg i 35 min.', 'Træk kødet fra hinanden med to gafler.', 'Rør coleslaw af kål og mayonnaise.', 'Fyld bollerne.']},
{id:'n24-us-chili',kat:'USA',navn:'Texas-chili med cheddar',foto:'',tid:90,portioner:4,tags:[],
 ing:['600 g oksekød i tern', '2 løg', '3 fed hvidløg', '2 spsk chilikrydderi', '1 tsk spidskommen', '2 dåser hakkede tomater', '1 dåse kidneybønner', '100 g cheddar', 'creme fraiche'],
 trin:['Brun kødet og løgene.', 'Tilsæt krydderier, tomat og 2 dl vand.', 'Simr i 1 time, og kom bønnerne i.', 'Servér med cheddar og creme fraiche.']},
{id:'n24-us-pancakes',kat:'USA',navn:'Amerikanske pandekager med bacon og ahornsirup',foto:'',tid:25,portioner:4,tags:[],
 ing:['200 g hvedemel', '2 tsk bagepulver', '1 spsk sukker', '2 æg', '3 dl mælk', '2 spsk smør', '200 g bacon', 'ahornsirup'],
 trin:['Pisk mel, bagepulver, sukker, æg, mælk og smeltet smør.', 'Steg tykke pandekager.', 'Steg baconen sprød.', 'Servér med sirup.']},
{id:'n24-mx-chilaquiles',kat:'Mexicansk & street food',navn:'Mexicanske æg med tortillachips og salsa',foto:'',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['200 g tortillachips', '4 æg', '3 dl salsa', '100 g revet ost', '1 avocado', 'creme fraiche'],
 trin:['Varm salsaen, og vend chipsene i.', 'Steg spejlæg.', 'Kom ost og æg ovenpå.', 'Servér med avocado og creme fraiche.']},
{id:'n24-ko-bibimbap',kat:'Korea',navn:'Bibimbap (koreansk risskål)',foto:'',tid:35,portioner:4,tags:[],
 ing:['200 g ris', '300 g hakket oksekød', '2 spsk sojasovs', '1 spsk sukker', '1 gulerod', '100 g spinat', '100 g bønnespirer', '4 æg', '2 spsk chilisovs (gochujang eller sriracha)'],
 trin:['Kog risene.', 'Steg kødet med soja og sukker.', 'Steg eller kog grøntsagerne kort hver for sig.', 'Kom det hele på risene med et spejlæg og chilisovs.']},
{id:'n24-ko-kimchi-ris',kat:'Korea',navn:'Stegte ris med kimchi',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['600 g kolde kogte ris', '200 g kimchi', '150 g bacon', '4 æg', '2 forårsløg', '1 spsk sojasovs'],
 trin:['Steg bacon og kimchi.', 'Kom risene i, og steg ved høj varme.', 'Smag til med soja.', 'Servér med spejlæg og forårsløg.']},
{id:'n24-vi-banh-mi',kat:'Vietnam',navn:'Banh mi-sandwich med svinekød',foto:'',tid:30,portioner:4,tags:[],
 ing:['4 små baguettes', '400 g svinekød i strimler', '2 spsk sojasovs', '1 spsk honning', '2 gulerødder', '½ agurk', '2 spsk eddike', '1 spsk sukker', 'koriander', 'mayonnaise'],
 trin:['Vend gulerod og agurk i eddike og sukker.', 'Steg kødet med soja og honning.', 'Smør baguetterne med mayonnaise.', 'Fyld med kød, syltet grønt og koriander.']},
{id:'n24-ma-tagine',kat:'Marokko',navn:'Kyllingetagine med abrikoser',foto:'',tid:60,portioner:4,tags:[],
 ing:['800 g kyllingelår', '2 løg', '1 tsk spidskommen', '1 tsk kanel', '1 tsk ingefær', '100 g tørrede abrikoser', '1 dåse kikærter', '4 dl bouillon', '200 g couscous'],
 trin:['Brun kyllingen med løg og krydderier.', 'Tilsæt abrikoser, kikærter og bouillon.', 'Simr under låg i 40 min.', 'Servér med couscous.']},
{id:'n24-ma-couscous-salat',kat:'Marokko',navn:'Couscoussalat med grønt og granatæble',foto:'',tid:20,portioner:4,tags:['vegetar', 'let'],
 ing:['200 g couscous', '1 agurk', '200 g cherrytomater', '1 granatæble', 'persille', 'mynte', '1 citron', '3 spsk olie'],
 trin:['Hæld kogende vand over couscousen, og lad den trække 5 min.', 'Skær grøntsagerne.', 'Vend med urter, granatæblekerner, citron og olie.']},
{id:'n24-de-schnitzel',kat:'Tyskland',navn:'Schnitzel med kartoffelsalat',foto:'',tid:40,portioner:4,tags:[],
 ing:['4 svineschnitzler', '1 æg', '1 dl rasp', '2 spsk smør', '800 g kartofler', '1 løg', '2 dl bouillon', '2 spsk eddike', '2 spsk olie', 'purløg'],
 trin:['Kog kartoflerne, skær dem i skiver, og vend dem med varm bouillon, eddike, olie og løg.', 'Vend kødet i æg og rasp.', 'Steg i smør 3 min. på hver side.', 'Drys purløg over salaten.']},
{id:'n24-de-currywurst',kat:'Tyskland',navn:'Currywurst med pommes frites',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['6 bratwurst eller pølser', '3 dl ketchup', '2 tsk karry', '1 tsk paprika', '600 g pommes frites'],
 trin:['Bag pommes frites.', 'Steg pølserne.', 'Varm ketchup med karry og paprika.', 'Skær pølserne i skiver, og hæld sovsen over.']},
{id:'n24-hu-gullasch-suppe',kat:'Ungarn',navn:'Ungarsk gullaschsuppe',foto:'',tid:90,portioner:4,tags:[],
 ing:['500 g oksekød i tern', '2 løg', '2 spsk paprika', '2 peberfrugter', '3 kartofler', '1 dåse hakkede tomater', '1,5 l bouillon', '1 tsk kommen'],
 trin:['Brun kød og løg.', 'Tilsæt paprika, kommen, tomat og bouillon, og simr i 1 time.', 'Kom peberfrugt og kartofler i tern i.', 'Kog 25 min. mere.']},
{id:'n24-se-koedboller',kat:'Sverige',navn:'Svenske kødboller med tyttebær',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g hakket svine- og oksekød', '1 æg', '1 dl rasp', '1 dl mælk', '1 løg', '2 dl fløde', '2 dl bouillon', '1 spsk sojasovs', '1 kg kartofler', 'tyttebærsyltetøj'],
 trin:['Rør farsen, og form små boller.', 'Steg dem gyldne.', 'Lav sovs af fløde, bouillon og soja.', 'Servér med kartofler og tyttebær.']},
{id:'n24-no-fiskesuppe',kat:'Norge',navn:'Norsk fiskesuppe med laks',foto:'',tid:35,portioner:4,tags:[],
 ing:['300 g laks', '200 g torsk', '2 gulerødder', '1 porre', '2 kartofler', '1 l fiskebouillon', '2 dl madlavningsfløde', 'dild'],
 trin:['Kog grøntsager i bouillon i 15 min.', 'Kom fisk i stykker i, og lad den trække 6 min.', 'Rør fløden i.', 'Drys dild over.']}
]);
Object.assign(CA_PRIS,{"n24-it-lasagne": 44.0, "n24-it-risotto-milanese": 32.0, "n24-it-osso-buco": 80.0, "n24-it-saltimbocca": 60.0, "n24-it-minestrone": 20.0, "n24-it-bruschetta": 16.0, "n24-it-caprese": 30.0, "n24-it-pasta-amatriciana": 24.0, "n24-it-pasta-cacio": 20.0, "n24-it-focaccia": 14.0, "n24-in-tikka-masala": 38.0, "n24-in-dal": 14.0, "n24-in-palak-paneer": 30.0, "n24-in-chana": 14.0, "n24-in-biryani": 36.0, "n24-in-aloo-gobi": 14.0, "n24-in-raita": 10.0, "n24-in-naan": 8.0, "n24-th-groen-karry-kylling": 32.0, "n24-th-tom-kha": 30.0, "n24-th-massaman": 48.0, "n24-th-larb": 26.0, "n24-th-papaya-salat": 16.0, "n24-th-satay": 32.0, "n24-jp-teriyaki-laks": 54.0, "n24-jp-ramen": 32.0, "n24-jp-sushi-bowl": 48.0, "n24-jp-yakitori": 30.0, "n24-jp-miso-suppe": 14.0, "n24-gr-moussaka": 44.0, "n24-gr-souvlaki": 36.0, "n24-gr-spanakopita": 30.0, "n24-gr-gyros": 32.0, "n24-gr-bagte-feta": 26.0, "n24-me-shawarma": 32.0, "n24-me-shakshuka": 16.0, "n24-me-kofta": 40.0, "n24-me-mujaddara": 12.0, "n24-me-fattoush": 20.0, "n24-fr-coq-au-vin": 56.0, "n24-fr-ratatouille": 22.0, "n24-fr-quiche": 32.0, "n24-fr-croque-madame": 26.0, "n24-fr-boeuf": 70.0, "n24-es-paella": 48.0, "n24-es-tortilla": 14.0, "n24-es-gazpacho": 20.0, "n24-es-albondigas": 28.0, "n24-es-patatas": 12.0, "n24-us-mac-cheese": 26.0, "n24-us-pulled-chicken": 32.0, "n24-us-chili": 40.0, "n24-us-pancakes": 24.0, "n24-mx-chilaquiles": 20.0, "n24-ko-bibimbap": 32.0, "n24-ko-kimchi-ris": 20.0, "n24-vi-banh-mi": 30.0, "n24-ma-tagine": 36.0, "n24-ma-couscous-salat": 20.0, "n24-de-schnitzel": 40.0, "n24-de-currywurst": 24.0, "n24-hu-gullasch-suppe": 36.0, "n24-se-koedboller": 36.0, "n24-no-fiskesuppe": 48.0});
// Version 61
STD_OPSKRIFTER.push(...[
{id:'n24-it2-pizza-margherita',kat:'Italien',navn:'Pizza margherita',foto:'fotos/retter/pizza.jpg',tid:90,portioner:4,tags:['vegetar'],
 ing:['25 g gær', '3 dl lunkent vand', '1 spsk olivenolie', '500 g hvedemel', '1 tsk salt', '2 dl tomatsovs', '2 kugler mozzarella', 'basilikum'],
 trin:['Ælt en dej af gær, vand, olie, mel og salt, og lad den hæve 1 time.', 'Del i 2, og rul tynde bunde.', 'Kom tomatsovs og mozzarella på.', 'Bag ved 250 grader i 10–12 min., og pynt med basilikum.']},
{id:'n24-it2-pasta-norma',kat:'Italien',navn:'Pasta alla norma med aubergine',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['300 g pasta', '1 aubergine', '1 dåse hakkede tomater', '2 fed hvidløg', '3 spsk olivenolie', 'basilikum', '50 g ricotta eller parmesan'],
 trin:['Steg aubergine i tern gylden i olie.', 'Tilsæt hvidløg og tomat, og kog 10 min.', 'Kog pastaen, og vend den i.', 'Pynt med basilikum og ost.']},
{id:'n24-it2-pollo-cacciatore',kat:'Italien',navn:'Pollo alla cacciatora (jægerkylling)',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '1 løg', '1 peberfrugt', '200 g champignon', '1 dåse hakkede tomater', '1 tsk rosmarin', '50 g oliven', '2 spsk olie'],
 trin:['Brun lårene i olie.', 'Tilsæt løg, peberfrugt og svampe.', 'Kom tomat, rosmarin og oliven i, og simr under låg i 40 min.', 'Servér med brød eller pasta.']},
{id:'n24-it2-arancini',kat:'Italien',navn:'Arancini (sprøde risboller)',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['300 g kold risotto', '1 kugle mozzarella', '1 æg', '1 dl rasp', '2 spsk mel', 'olie'],
 trin:['Form risboller med et stykke mozzarella i midten.', 'Vend dem i mel, æg og rasp.', 'Steg dem gyldne i olie, eller bag dem ved 220 grader i 20 min.']},
{id:'n24-it2-tiramisu',kat:'Italien',navn:'Tiramisu klassisk',foto:'',tid:30,portioner:4,tags:[],
 ing:['3 æg', '75 g sukker', '250 g mascarpone', '2 dl stærk kaffe', '200 g savoiardi-kiks', 'kakao'],
 trin:['Pisk æggeblommer og sukker, og rør mascarpone i.', 'Pisk hviderne stive, og vend dem i.', 'Dyp kiksene i kaffe, og læg dem i lag med cremen.', 'Drys kakao over, og stil koldt i 6 timer.']},
{id:'n24-it2-panzanella',kat:'Italien',navn:'Panzanella (brødsalat)',foto:'',tid:20,portioner:4,tags:['vegetar', 'billig'],
 ing:['4 skiver dagsgammelt brød', '4 tomater', '1 agurk', '1 rødløg', 'basilikum', '4 spsk olivenolie', '2 spsk eddike', 'salt'],
 trin:['Skær brødet i tern, og rist dem.', 'Skær grøntsagerne.', 'Vend det hele med olie, eddike og salt.', 'Lad salaten trække 10 min.']},
{id:'n24-it2-polenta',kat:'Italien',navn:'Cremet polenta med svampe',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['200 g polenta', '1 l bouillon', '50 g parmesan', '30 g smør', '400 g champignon', '2 fed hvidløg', 'timian'],
 trin:['Kog polentaen i bouillon under omrøring i 10 min.', 'Rør parmesan og smør i.', 'Steg svampe med hvidløg og timian.', 'Servér svampene på polentaen.']},
{id:'n24-it2-pasta-salsiccia',kat:'Italien',navn:'Pasta med salsiccia og fennikel',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g pasta', '300 g salsiccia eller medister', '1 fennikel', '1 dl fløde', '1 fed hvidløg', '30 g parmesan'],
 trin:['Kog pastaen.', 'Steg pølsekødet uden skind i stykker.', 'Tilsæt fennikel og hvidløg, og hæld fløden ved.', 'Vend pastaen og parmesan i.']},
{id:'n24-it2-calzone',kat:'Italien',navn:'Calzone med skinke og ost',foto:'',tid:70,portioner:4,tags:[],
 ing:['1 portion pizzadej', '1 dl tomatsovs', '150 g skinke', '150 g revet mozzarella', '100 g champignon'],
 trin:['Del dejen i 4, og rul runde bunde.', 'Kom tomatsovs, skinke, ost og svampe på den ene halvdel.', 'Fold dem sammen, og tryk kanten.', 'Bag ved 225 grader i 15 min.']},
{id:'n24-in2-butter-chicken',kat:'Indien',navn:'Murgh makhani (smørkylling)',foto:'',tid:45,portioner:4,tags:[],
 ing:['600 g kyllingelår uden ben', '2 dl yoghurt', '2 tsk garam masala', '50 g smør', '1 løg', '1 dåse hakkede tomater', '2 dl fløde', '1 tsk chili', '200 g ris'],
 trin:['Mariner kyllingen i yoghurt og garam masala.', 'Steg den i halvdelen af smørret.', 'Svits løg i resten af smørret, tilsæt tomat og chili, kog 10 min., og blend.', 'Kom fløde og kylling i, og simr 10 min.']},
{id:'n24-in2-korma',kat:'Indien',navn:'Kylling korma med cashew',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g kyllingebryst', '1 løg', '2 fed hvidløg', '1 stk ingefær', '2 tsk karry', '50 g cashewnødder', '2 dl fløde', '1 dl yoghurt', '200 g ris'],
 trin:['Blend cashew med lidt vand til en pasta.', 'Svits løg, hvidløg, ingefær og karry.', 'Tilsæt kylling, cashewpasta, fløde og yoghurt.', 'Simr 15 min., og servér med ris.']},
{id:'n24-in2-vindaloo',kat:'Indien',navn:'Svinekød vindaloo',foto:'',tid:90,portioner:4,tags:[],
 ing:['600 g svinekød i tern', '2 løg', '4 fed hvidløg', '2 tsk chili', '2 tsk spidskommen', '1 tsk kanel', '3 spsk eddike', '1 dåse hakkede tomater', '200 g ris'],
 trin:['Rør krydderier og eddike til en pasta, og vend kødet i.', 'Svits løgene.', 'Tilsæt kød og tomat, og simr under låg i 1 time.', 'Servér med ris.']},
{id:'n24-in2-samosa',kat:'Indien',navn:'Grøntsags-samosa i ovn',foto:'',tid:50,portioner:4,tags:['vegetar'],
 ing:['6 plader filodej', '3 kogte kartofler', '150 g ærter', '1 løg', '2 tsk karry', '30 g smør'],
 trin:['Mos kartoflerne groft, og vend ærter, løg og karry i.', 'Skær filodejen i strimler.', 'Fold fyld i trekanter, og pensl med smør.', 'Bag ved 200 grader i 20 min.']},
{id:'n24-in2-tandoori',kat:'Indien',navn:'Tandoori-kylling i ovn',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '2 dl yoghurt', '2 tsk tandoori-krydderi', '1 citron', '2 fed hvidløg', '200 g ris', 'agurk'],
 trin:['Rids kyllingen, og vend den i yoghurt, krydderi, citron og hvidløg.', 'Lad den trække 30 min.', 'Bag ved 220 grader i 35 min.', 'Servér med ris og agurk.']},
{id:'n24-in2-rajma',kat:'Indien',navn:'Rajma (bønnegryde)',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['2 dåser kidneybønner', '1 løg', '2 fed hvidløg', '1 stk ingefær', '2 tsk garam masala', '1 dåse hakkede tomater', '200 g ris'],
 trin:['Svits løg, hvidløg og ingefær.', 'Tilsæt krydderi og tomat, og kog 5 min.', 'Kom bønnerne i, og simr 15 min.', 'Servér med ris.']},
{id:'n24-in2-pulao',kat:'Indien',navn:'Grøntsagspulao (krydrede ris)',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['300 g basmatiris', '1 løg', '200 g ærter', '2 gulerødder', '1 kanelstang', '4 kardemommekapsler', '1 tsk spidskommen', '6 dl bouillon', '1 spsk smør'],
 trin:['Svits løg og krydderier i smør.', 'Tilsæt ris, gulerod og bouillon.', 'Kog under låg i 12 min.', 'Rør ærterne i, og lad det stå 5 min.']},
{id:'n24-th2-pad-kra-pao',kat:'Thailand',navn:'Pad kra pao (basilikum-kylling)',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g hakket kylling', '4 fed hvidløg', '2 chili', '2 spsk østerssovs', '1 spsk fiskesovs', '1 tsk sukker', '1 bundt thaibasilikum', '4 æg', '200 g jasminris'],
 trin:['Kog risene.', 'Steg hvidløg og chili, og tilsæt kyllingen.', 'Smag til med østerssovs, fiskesovs og sukker, og vend basilikum i.', 'Servér med ris og et spejlæg.']},
{id:'n24-th2-rod-karry-and',kat:'Thailand',navn:'Rød karry med svinekød og bambus',foto:'',tid:30,portioner:4,tags:[],
 ing:['400 g svinekød i strimler', '2 spsk rød karrypasta', '1 dåse kokosmælk', '1 dåse bambusskud', '1 peberfrugt', '1 spsk fiskesovs', 'basilikum', '200 g ris'],
 trin:['Varm karrypasta, og rør kokosmælk i.', 'Kom kød, bambus og peberfrugt i.', 'Kog 8 min.', 'Smag til med fiskesovs, og drys basilikum over.']},
{id:'n24-th2-tom-yum',kat:'Thailand',navn:'Tom yum med rejer',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g rejer', '1,2 l bouillon', '2 stængler citrongræs', '1 stk ingefær', '200 g champignon', '2 limefrugter', '2 spsk fiskesovs', '1 chili', 'koriander'],
 trin:['Kog bouillon med citrongræs, ingefær og chili i 10 min.', 'Kom svampe og rejer i.', 'Smag til med lime og fiskesovs.', 'Drys koriander over.']},
{id:'n24-th2-pad-see-ew',kat:'Thailand',navn:'Pad see ew (brede nudler med broccoli)',foto:'',tid:25,portioner:4,tags:[],
 ing:['300 g brede risnudler', '300 g kyllingebryst', '1 broccoli', '2 æg', '3 spsk sojasovs', '1 spsk østerssovs', '1 spsk olie'],
 trin:['Læg nudlerne i blød.', 'Steg kyllingen og broccolien.', 'Rør æggene i.', 'Vend nudler og sovsene i.']},
{id:'n24-th2-cashew',kat:'Thailand',navn:'Thai-kylling med cashew og chili',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g kyllingebryst', '75 g cashewnødder', '1 løg', '1 peberfrugt', '2 tørrede chili', '2 spsk østerssovs', '1 spsk sojasovs', '200 g ris'],
 trin:['Kog risene.', 'Steg kylling, løg og peberfrugt.', 'Tilsæt chili, cashew og sovsene.', 'Servér med ris.']},
{id:'n24-th2-mango-ris',kat:'Thailand',navn:'Klæbris med mango og kokos',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['200 g klæbris (sticky rice)', '1 dåse kokosmælk', '3 spsk sukker', '1 knivspids salt', '2 mangoer'],
 trin:['Kog risene efter pakken.', 'Varm kokosmælk med sukker og salt.', 'Hæld halvdelen over risene, og lad dem trække.', 'Servér med mango og resten af kokosmælken.']},
{id:'n24-th2-fiskekager',kat:'Thailand',navn:'Thai-fiskefrikadeller',foto:'',tid:30,portioner:4,tags:[],
 ing:['400 g hvid fisk', '1 spsk rød karrypasta', '1 æg', '2 spsk fiskesovs', '50 g grønne bønner', 'sød chilisovs', 'olie'],
 trin:['Blend fisk, karrypasta, æg og fiskesovs.', 'Rør snittede bønner i.', 'Form små kager, og steg dem i olie.', 'Servér med sød chilisovs.']},
{id:'n24-jp2-katsu',kat:'Japan',navn:'Katsu-kylling med karrysovs',foto:'',tid:35,portioner:4,tags:[],
 ing:['4 kyllingebryst', '1 æg', '2 dl panko eller rasp', '1 løg', '1 gulerod', '2 tsk karry', '1 spsk mel', '4 dl bouillon', '200 g ris', 'olie'],
 trin:['Bank kyllingen flad, og vend den i æg og panko.', 'Steg den sprød i olie.', 'Lav karrysovs af løg, gulerod, karry, mel og bouillon.', 'Skær kyllingen i skiver, og servér med ris og sovs.']},
{id:'n24-jp2-gyoza',kat:'Japan',navn:'Gyoza (stegte dumplings)',foto:'',tid:50,portioner:4,tags:[],
 ing:['30 gyozaplader', '300 g hakket svinekød', '¼ spidskål', '2 forårsløg', '1 tsk ingefær', '2 spsk sojasovs', '1 spsk olie', '1 dl vand'],
 trin:['Rør fars med kål, forårsløg, ingefær og soja.', 'Fyld pladerne, og fold dem.', 'Steg dem 2 min. i olie, hæld vand ved, og damp under låg i 5 min.', 'Servér med sojasovs.']},
{id:'n24-jp2-okonomiyaki',kat:'Japan',navn:'Okonomiyaki (japansk kålpandekage)',foto:'',tid:30,portioner:4,tags:[],
 ing:['200 g hvedemel', '2 æg', '2 dl vand', '¼ spidskål', '150 g bacon', '3 forårsløg', '3 spsk okonomi- eller barbecuesovs', 'mayonnaise'],
 trin:['Rør mel, æg og vand.', 'Vend snittet kål og forårsløg i.', 'Steg tykke pandekager med bacon på, 5 min. på hver side.', 'Kom sovs og mayonnaise på.']},
{id:'n24-jp2-udon',kat:'Japan',navn:'Udon-nudler i bouillon',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['400 g udonnudler', '1,2 l bouillon', '3 spsk sojasovs', '1 spsk mirin eller sukker', '200 g champignon', '2 forårsløg', '4 æg'],
 trin:['Kog bouillon med soja og mirin.', 'Kom svampe i.', 'Kog nudlerne i bouillonen.', 'Kom forårsløg og et blødkogt æg på.']},
{id:'n24-jp2-onigiri',kat:'Japan',navn:'Onigiri (risboller med laks)',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g sushiris', '150 g laks', '1 spsk sojasovs', 'nori', 'salt'],
 trin:['Kog risene, og lad dem køle lidt.', 'Steg laksen, og pil den.', 'Form trekanter af ris med laks i midten.', 'Vikl et stykke nori om.']},
{id:'n24-jp2-donburi',kat:'Japan',navn:'Oyakodon (kylling og æg på ris)',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g kyllingelår uden ben', '1 løg', '4 æg', '3 dl bouillon', '3 spsk sojasovs', '1 spsk sukker', '200 g ris'],
 trin:['Kog risene.', 'Kog løg og kylling i bouillon med soja og sukker i 8 min.', 'Hæld sammenpiskede æg over, og læg låg på i 2 min.', 'Servér over risene.']},
{id:'n24-ko2-bulgogi',kat:'Korea',navn:'Bulgogi (marineret oksekød)',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g oksekød i tynde skiver', '4 spsk sojasovs', '2 spsk sukker', '1 pære', '3 fed hvidløg', '1 spsk sesamolie', '200 g ris', 'salat'],
 trin:['Riv pæren, og rør med soja, sukker, hvidløg og sesamolie.', 'Mariner kødet 20 min.', 'Steg det hurtigt ved høj varme.', 'Servér med ris og salatblade.']},
{id:'n24-ko2-japchae',kat:'Korea',navn:'Japchae (glasnudler med grønt)',foto:'',tid:30,portioner:4,tags:[],
 ing:['200 g glasnudler', '200 g oksekød i strimler', '1 gulerod', '100 g spinat', '1 løg', '200 g champignon', '4 spsk sojasovs', '1 spsk sukker', '1 spsk sesamolie'],
 trin:['Kog nudlerne.', 'Steg kød og grøntsager hver for sig.', 'Vend det hele med soja, sukker og sesamolie.']},
{id:'n24-ko2-kylling',kat:'Korea',navn:'Koreansk sprød kylling',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g kyllingelår uden ben', '4 spsk maizena', '3 spsk gochujang eller sriracha', '2 spsk honning', '2 spsk sojasovs', '1 fed hvidløg', 'sesamfrø', '200 g ris', 'olie'],
 trin:['Vend kyllingen i maizena, og steg den sprød.', 'Kog chilisovs, honning, soja og hvidløg.', 'Vend kyllingen i sovsen.', 'Drys sesam over.']},
{id:'n24-ko2-pandekage',kat:'Korea',navn:'Koreanske grøntsagspandekager',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['200 g hvedemel', '3 dl vand', '1 æg', '1 squash', '1 gulerod', '4 forårsløg', '2 spsk olie', 'sojasovs'],
 trin:['Rør mel, vand og æg.', 'Vend strimler af grøntsager i.', 'Steg tynde pandekager sprøde.', 'Servér med sojasovs.']},
{id:'n24-vi2-foraarsruller',kat:'Vietnam',navn:'Friske forårsruller med rejer',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['12 rispapir', '200 g rejer', '100 g risnudler', '1 agurk', '1 gulerod', 'salat', 'mynte', 'koriander', '3 spsk peanutbutter', '2 spsk sojasovs'],
 trin:['Kog nudlerne, og skær grøntsagerne i strimler.', 'Dyp rispapiret i lunkent vand.', 'Rul rejer, nudler, grønt og urter ind.', 'Rør peanutbutter og soja til en dip.']},
{id:'n24-vi2-bun-cha',kat:'Vietnam',navn:'Bun cha (svinefrikadeller med nudler)',foto:'',tid:35,portioner:4,tags:[],
 ing:['400 g hakket svinekød', '2 spsk fiskesovs', '1 spsk sukker', '250 g risnudler', 'salat', 'mynte', '2 limefrugter', '1 gulerod'],
 trin:['Rør kød med fiskesovs og sukker, form små bøffer, og steg dem.', 'Kog nudlerne.', 'Lav dip af lime, fiskesovs, sukker og vand.', 'Servér med salat, urter og nudler.']},
{id:'n24-vi2-citrongraes-kylling',kat:'Vietnam',navn:'Citrongræskylling med ris',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g kyllingelår uden ben', '2 stængler citrongræs', '2 fed hvidløg', '2 spsk fiskesovs', '1 spsk sukker', '200 g ris', 'agurk'],
 trin:['Hak citrongræs fint, og vend kyllingen i det med hvidløg, fiskesovs og sukker.', 'Steg kyllingen gylden.', 'Kog risene.', 'Servér med agurk.']},
{id:'n24-gr2-kleftiko',kat:'Grækenland',navn:'Lammekølle i ovn med kartofler (kleftiko)',foto:'',tid:180,portioner:4,tags:[],
 ing:['1 lammekølle', '1 kg kartofler', '4 fed hvidløg', '2 citroner', '2 tsk oregano', '4 spsk olivenolie', 'salt'],
 trin:['Rids køllen, og stik hvidløg ind.', 'Gnid med citron, oregano, olie og salt.', 'Læg den med kartofler i et fad, dæk med folie, og steg ved 160 grader i 2½ time.', 'Tag folien af de sidste 20 min.']},
{id:'n24-gr2-pastitsio',kat:'Grækenland',navn:'Pastitsio (græsk makaronigratin)',foto:'',tid:75,portioner:4,tags:[],
 ing:['300 g makaroni', '500 g hakket oksekød', '1 løg', '1 dåse hakkede tomater', '1 tsk kanel', '50 g smør', '50 g mel', '5 dl mælk', '1 æg', '50 g parmesan'],
 trin:['Kog makaronien.', 'Brun kød og løg med tomat og kanel.', 'Lav béchamel med ægget.', 'Læg pasta, kød og sovs i lag, drys ost på, og bag ved 180 grader i 40 min.']},
{id:'n24-gr2-gemista',kat:'Grækenland',navn:'Gemista (fyldte tomater og peberfrugter)',foto:'',tid:70,portioner:4,tags:['vegetar'],
 ing:['4 store tomater', '4 peberfrugter', '150 g ris', '1 løg', '1 squash', 'mynte', 'persille', '4 spsk olivenolie'],
 trin:['Skær låg af grøntsagerne, og tag indmaden ud.', 'Bland ris, hakket indmad, løg, squash og urter.', 'Fyld grøntsagerne, og dryp med olie.', 'Bag ved 190 grader i 50 min.']},
{id:'n24-gr2-avgolemono',kat:'Grækenland',navn:'Avgolemono (citronsuppe med kylling)',foto:'',tid:40,portioner:4,tags:[],
 ing:['1,5 l hønsebouillon', '300 g kyllingebryst', '100 g ris', '3 æg', '2 citroner'],
 trin:['Kog kylling og ris i bouillonen i 15 min.', 'Pisk æg og citronsaft.', 'Pisk lidt varm suppe i æggene, og hæld det hele tilbage.', 'Varm uden at koge.']},
{id:'n24-me2-hummus-kod',kat:'Mellemøsten',navn:'Hummus med krydret hakket kød',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['300 g hummus', '300 g hakket lam eller okse', '1 tsk spidskommen', '1 tsk kanel', '50 g pinjekerner', 'persille', 'pitabrød'],
 trin:['Brun kødet med krydderier.', 'Rist pinjekernerne.', 'Fordel hummus på et fad, og kom kød og kerner over.', 'Servér med pita.']},
{id:'n24-me2-baba',kat:'Mellemøsten',navn:'Baba ganoush (auberginedip)',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['2 auberginer', '2 spsk tahin', '1 citron', '1 fed hvidløg', '2 spsk olivenolie', 'persille', 'pitabrød'],
 trin:['Bag auberginerne hele ved 220 grader i 35 min.', 'Skrab kødet ud.', 'Mos med tahin, citron, hvidløg og olie.', 'Servér med pita.']},
{id:'n24-me2-maqluba',kat:'Mellemøsten',navn:'Maqluba (vendt ris med kylling og grønt)',foto:'',tid:75,portioner:4,tags:[],
 ing:['600 g kyllingelår', '1 aubergine', '1 blomkål', '300 g ris', '1 tsk spidskommen', '1 tsk kanel', '7 dl bouillon', 'olie'],
 trin:['Steg aubergine og blomkål gyldne.', 'Brun kyllingen.', 'Læg kylling, grønt og ris i lag i en gryde, hæld bouillon og krydderi ved, og kog under låg i 25 min.', 'Vend gryden ud på et fad.']},
{id:'n24-me2-kibbeh',kat:'Mellemøsten',navn:'Bagt kibbeh med bulgur og kød',foto:'',tid:60,portioner:4,tags:[],
 ing:['200 g bulgur', '500 g hakket lam eller okse', '1 løg', '1 tsk spidskommen', '1 tsk allehånde', '50 g pinjekerner', '3 spsk olie'],
 trin:['Læg bulguren i blød, og ælt den med halvdelen af kødet.', 'Steg resten af kødet med løg, krydderier og pinjekerner.', 'Læg bulgur-kød, fyld og bulgur-kød i lag i et fad.', 'Dryp med olie, og bag ved 200 grader i 30 min.']},
{id:'n24-ma2-harira',kat:'Marokko',navn:'Harira (tomat- og linsesuppe)',foto:'',tid:45,portioner:4,tags:['billig'],
 ing:['150 g røde linser', '1 dåse kikærter', '1 dåse hakkede tomater', '1 løg', '2 stænger selleri', '1 tsk ingefær', '1 tsk kanel', '1,5 l bouillon', 'koriander', 'citron'],
 trin:['Svits løg og selleri med krydderier.', 'Tilsæt linser, tomat og bouillon, og kog 25 min.', 'Kom kikærterne i.', 'Servér med koriander og citron.']},
{id:'n24-ma2-kefta',kat:'Marokko',navn:'Kefta-tagine med æg',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g hakket okse', '1 løg', '1 tsk spidskommen', '1 tsk paprika', '2 dåser hakkede tomater', '4 æg', 'koriander', 'brød'],
 trin:['Form små kødboller med krydderier.', 'Kog tomat med løg i 10 min., og kom bollerne i.', 'Simr 15 min., og slå æggene ud i sovsen.', 'Læg låg på i 6 min., og drys koriander over.']},
{id:'n24-fr2-steak-frites',kat:'Frankrig',navn:'Bøf med pommes frites og bearnaise',foto:'',tid:40,portioner:4,tags:[],
 ing:['4 bøffer (entrecote eller tyksteg)', '1 kg kartofler', '2 spsk olie', '1 pakke bearnaisesovs', 'salat'],
 trin:['Skær kartoflerne i stave, og bag dem i olie ved 225 grader i 35 min.', 'Steg bøfferne 3 min. på hver side.', 'Lad dem hvile 5 min.', 'Servér med bearnaise og salat.']},
{id:'n24-fr2-loegsuppe',kat:'Frankrig',navn:'Fransk løgsuppe med ostebrød',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 kg løg', '50 g smør', '1 spsk mel', '1,5 l bouillon', '1 baguette', '150 g revet gruyère eller ost'],
 trin:['Steg løgene i smør ved svag varme i 30 min., til de er brune.', 'Drys mel over, og hæld bouillonen ved. Kog 15 min.', 'Kom suppen i skåle, og læg brød med ost ovenpå.', 'Gratinér i ovnen ved 250 grader.']},
{id:'n24-fr2-kylling-dijon',kat:'Frankrig',navn:'Kylling i dijonsennep og fløde',foto:'',tid:30,portioner:4,tags:[],
 ing:['4 kyllingebryst', '2 spsk dijonsennep', '2 dl fløde', '1 skalotteløg', '1 dl hvidvin eller bouillon', 'estragon', '800 g kartofler'],
 trin:['Kog kartoflerne.', 'Steg kyllingen, og tag den af.', 'Svits løget, hæld vin, fløde og sennep ved, og kog lidt ind.', 'Kom kyllingen tilbage, og drys estragon over.']},
{id:'n24-fr2-tarte-tatin',kat:'Frankrig',navn:'Tarte tatin (omvendt æbletærte)',foto:'',tid:60,portioner:4,tags:[],
 ing:['6 æbler', '100 g sukker', '50 g smør', '1 rulle butterdej'],
 trin:['Karamellisér sukker og smør i en ovnfast pande.', 'Læg æblebåde tæt i karamellen, og kog 10 min.', 'Læg butterdejen over, og bag ved 200 grader i 25 min.', 'Vend den ud på et fad.']},
{id:'n24-es2-chorizo-kartofler',kat:'Spanien',navn:'Kartofler med chorizo og paprika',foto:'',tid:35,portioner:4,tags:[],
 ing:['1 kg kartofler', '150 g chorizo', '1 løg', '1 peberfrugt', '2 tsk paprika', '4 æg', '2 spsk olie'],
 trin:['Steg kartofler i tern sprøde.', 'Tilsæt chorizo, løg og peberfrugt.', 'Krydr med paprika.', 'Servér med spejlæg.']},
{id:'n24-es2-gambas',kat:'Spanien',navn:'Gambas al ajillo (hvidløgsrejer)',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['400 g rejer (rå)', '6 fed hvidløg', '1 chili', '1 dl olivenolie', 'persille', 'brød'],
 trin:['Varm olien med hvidløg og chili.', 'Kom rejerne i, og steg 2–3 min.', 'Drys persille over.', 'Servér med brød.']},
{id:'n24-es2-churros',kat:'Spanien',navn:'Churros med chokolade',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['2,5 dl vand', '50 g smør', '150 g hvedemel', '1 æg', 'olie', 'sukker', 'kanel', '100 g chokolade', '1 dl fløde'],
 trin:['Kog vand og smør, rør melet i, og pisk ægget i.', 'Sprøjt strimler ud i varm olie, og steg dem gyldne.', 'Vend dem i kanelsukker.', 'Servér med smeltet chokolade og fløde.']},
{id:'n24-us2-meatloaf',kat:'USA',navn:'Amerikansk farsbrød med kartoffelmos',foto:'',tid:75,portioner:4,tags:[],
 ing:['600 g hakket oksekød', '1 løg', '1 æg', '1 dl rasp', '1 dl mælk', '1 dl ketchup', '1 spsk brun farin', '1 kg kartofler', '2 dl mælk', '30 g smør'],
 trin:['Rør farsen, og form et brød i et fad.', 'Rør ketchup og farin, og smør det ovenpå.', 'Bag ved 190 grader i 50 min.', 'Servér med kartoffelmos.']},
{id:'n24-us2-ribs',kat:'USA',navn:'Spareribs i ovn med barbecuesovs',foto:'',tid:150,portioner:4,tags:[],
 ing:['1,5 kg spareribs', '2 tsk paprika', '1 tsk hvidløgspulver', '1 spsk brun farin', '3 dl barbecuesovs', 'majskolber'],
 trin:['Gnid ribbenene med krydderierne.', 'Dæk med folie, og bag ved 150 grader i 2 timer.', 'Pensl med barbecuesovs, og bag ved 220 grader i 15 min.', 'Servér med majs.']},
{id:'n24-us2-clam-chowder',kat:'USA',navn:'Amerikansk muslingesuppe (clam chowder)',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g muslinger eller 2 dåser', '150 g bacon', '1 løg', '3 kartofler', '2 spsk mel', '7 dl mælk', '2 dl fløde', 'timian'],
 trin:['Steg bacon og løg.', 'Drys mel over, og rør mælk i.', 'Kom kartofler i tern i, og kog 15 min.', 'Tilsæt muslinger og fløde, og varm igennem.']},
{id:'n24-us2-cookies',kat:'USA',navn:'Amerikanske småkager med chokolade',foto:'',tid:30,portioner:4,tags:[],
 ing:['125 g smør', '100 g brun farin', '50 g sukker', '1 æg', '200 g hvedemel', '1 tsk bagepulver', '150 g chokoladestykker'],
 trin:['Tænd ovnen på 180 grader.', 'Rør smør, farin og sukker, og rør ægget i.', 'Rør mel, bagepulver og chokolade i.', 'Sæt klatter på bagepapir, og bag i 10–12 min.']},
{id:'n24-us2-cornbread',kat:'USA',navn:'Majsbrød',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['200 g majsmel', '125 g hvedemel', '2 tsk bagepulver', '2 spsk sukker', '2 æg', '2,5 dl mælk', '75 g smør'],
 trin:['Tænd ovnen på 200 grader.', 'Bland det tørre.', 'Rør æg, mælk og smeltet smør i.', 'Bag i en form i 25 min.']},
{id:'n24-de2-spaetzle',kat:'Tyskland',navn:'Käsespätzle med ristede løg',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['300 g hvedemel', '4 æg', '1 dl vand', '150 g revet ost', '2 løg', '30 g smør'],
 trin:['Rør mel, æg, vand og salt til en sej dej.', 'Pres eller skrab små stykker ned i kogende vand, og kog til de flyder op.', 'Steg løgene brune i smør.', 'Lag spätzle og ost, og kom løg ovenpå.']},
{id:'n24-de2-sauerbraten',kat:'Tyskland',navn:'Svinemørbrad med surkål og kartofler',foto:'',tid:40,portioner:4,tags:[],
 ing:['1 svinemørbrad', '1 glas surkål', '1 æble', '1 løg', '1 kg kartofler', '2 spsk smør', 'sennep'],
 trin:['Kog kartoflerne.', 'Steg mørbraden 15 min.', 'Varm surkål med æble og løg.', 'Servér med sennep.']},
{id:'n24-de2-kartoffelpuffer',kat:'Tyskland',navn:'Kartoffelpuffer med æblemos',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 kg kartofler', '1 løg', '2 æg', '3 spsk mel', 'olie', 'æblemos'],
 trin:['Riv kartofler og løg, og pres væden fra.', 'Rør æg, mel og salt i.', 'Steg flade kager sprøde i olie.', 'Servér med æblemos.']},
{id:'n24-hu2-paprikash',kat:'Ungarn',navn:'Kylling paprikash',foto:'',tid:45,portioner:4,tags:[],
 ing:['8 kyllingelår', '2 løg', '2 spsk paprika', '1 peberfrugt', '3 dl bouillon', '2 dl creme fraiche', '300 g pasta'],
 trin:['Brun kyllingen.', 'Svits løg og paprika.', 'Tilsæt peberfrugt og bouillon, og simr 30 min.', 'Rør creme fraiche i, og servér med pasta.']},
{id:'n24-se2-janssons',kat:'Sverige',navn:'Janssons frestelse',foto:'',tid:70,portioner:4,tags:[],
 ing:['1 kg kartofler', '2 løg', '1 dåse ansjoser', '3 dl fløde', '2 spsk rasp', '20 g smør'],
 trin:['Skær kartoflerne i stave og løgene i skiver.', 'Læg dem i lag med ansjoserne i et fad.', 'Hæld fløde og lidt ansjoslage over, drys rasp og smør på.', 'Bag ved 200 grader i 50 min.']},
{id:'n24-se2-pyttipanna',kat:'Sverige',navn:'Pytt i panna med rødbeder',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['800 g kogte kartofler', '300 g kødrester eller pølser', '2 løg', '4 æg', 'rødbeder', '2 spsk smør'],
 trin:['Skær kartofler, kød og løg i små tern.', 'Steg dem sprøde i smør.', 'Steg spejlæg.', 'Servér med rødbeder.']},
{id:'n24-no2-faarikal',kat:'Norge',navn:'Fårikål (lam i kål)',foto:'',tid:150,portioner:4,tags:[],
 ing:['1 kg lammeskulder i stykker', '1 hvidkål', '2 spsk hele peberkorn', '1 l vand', '1 kg kartofler', 'salt'],
 trin:['Læg kød og kål i lag i en gryde med peber og salt.', 'Hæld vandet ved.', 'Kog under låg ved svag varme i 2 timer.', 'Servér med kartofler.']},
{id:'n24-pl-pierogi',kat:'Polen',navn:'Pierogi med kartoffel og ost',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['300 g hvedemel', '1 æg', '1,5 dl vand', '400 g kogte kartofler', '150 g hytteost', '1 løg', '30 g smør'],
 trin:['Rør en dej af mel, æg og vand.', 'Mos kartofler og ost, og rør stegt løg i.', 'Rul dejen ud, stik cirkler, fyld dem, og klem dem sammen.', 'Kog dem 3 min., og vend dem i smør.']},
{id:'n24-pl-bigos',kat:'Polen',navn:'Bigos (jægergryde med surkål)',foto:'',tid:90,portioner:4,tags:[],
 ing:['500 g svinekød i tern', '200 g pølse', '1 glas surkål', '¼ hvidkål', '1 løg', '200 g champignon', '2 laurbærblade', '1 dåse hakkede tomater'],
 trin:['Brun kød, pølse og løg.', 'Tilsæt surkål, kål, svampe, tomat og laurbær.', 'Simr under låg i 1 time.', 'Servér med brød.']},
{id:'n24-uk-shepherds',kat:'England',navn:'Engelsk hyrdetærte med lam og kartoffelmos',foto:'',tid:75,portioner:4,tags:[],
 ing:['500 g hakket lam eller okse', '1 løg', '2 gulerødder', '200 g ærter', '2 spsk tomatpuré', '3 dl bouillon', '1 kg kartofler', '2 dl mælk', '50 g ost'],
 trin:['Brun kød, løg og gulerødder, tilsæt puré og bouillon, og simr 15 min.', 'Kog kartoflerne, og mos dem.', 'Kom kød og ærter i et fad, mos ovenpå og ost.', 'Bag ved 200 grader i 25 min.']},
{id:'n24-uk-english-breakfast',kat:'England',navn:'Engelsk morgenmad',foto:'',tid:25,portioner:4,tags:[],
 ing:['8 pølser', '8 skiver bacon', '4 æg', '1 dåse bønner i tomat', '4 tomater', '200 g champignon', '4 skiver toast'],
 trin:['Steg pølser og bacon.', 'Steg svampe og halverede tomater.', 'Varm bønnerne.', 'Steg æg, og servér med toast.']},
{id:'n24-uk-fish-pie',kat:'England',navn:'Engelsk fisketærte med kartoffelmos',foto:'',tid:60,portioner:4,tags:[],
 ing:['600 g blandet fisk', '200 g rejer', '5 dl mælk', '2 spsk smør', '2 spsk mel', 'persille', '1 kg kartofler', '50 g ost'],
 trin:['Pocher fisken i mælken.', 'Lav sovs af smør, mel og mælken, og kom fisk, rejer og persille i.', 'Kom det i et fad med kartoffelmos ovenpå og ost.', 'Bag ved 200 grader i 25 min.']},
{id:'n24-br-feijoada',kat:'Brasilien',navn:'Feijoada (bønner med pølse og svinekød)',foto:'',tid:90,portioner:4,tags:[],
 ing:['2 dåser sorte bønner', '300 g svinekød i tern', '200 g chorizo', '150 g bacon', '1 løg', '3 fed hvidløg', '2 laurbærblade', '200 g ris', '1 appelsin'],
 trin:['Brun kød, chorizo og bacon.', 'Tilsæt løg, hvidløg, bønner, laurbær og 5 dl vand.', 'Simr 1 time.', 'Servér med ris og appelsinbåde.']},
{id:'n24-pe-ceviche',kat:'Peru',navn:'Ceviche med fisk og lime',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['400 g meget frisk hvid fisk', '5 limefrugter', '1 rødløg', '1 chili', 'koriander', '1 avocado', 'salt'],
 trin:['Skær fisken i små tern.', 'Dæk med limesaft, og lad den trække 15 min. i køleskabet.', 'Vend løg, chili og koriander i.', 'Servér med avocado.']},
{id:'n24-ca-jerk',kat:'Caribien',navn:'Caribisk krydret kylling med ris og bønner (jerk)',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '2 tsk jerk-krydderi', '1 lime', '2 spsk olie', '200 g ris', '1 dåse kidneybønner', '1 dl kokosmælk'],
 trin:['Gnid lårene med krydderi, lime og olie.', 'Bag dem ved 200 grader i 40 min.', 'Kog ris med bønner og kokosmælk.', 'Servér sammen.']}
]);
Object.assign(CA_PRIS,{"n24-it2-pizza-margherita": 24.0, "n24-it2-pasta-norma": 22.0, "n24-it2-pollo-cacciatore": 34.0, "n24-it2-arancini": 20.0, "n24-it2-tiramisu": 40.0, "n24-it2-panzanella": 18.0, "n24-it2-polenta": 20.0, "n24-it2-pasta-salsiccia": 30.0, "n24-it2-calzone": 26.0, "n24-in2-butter-chicken": 38.0, "n24-in2-korma": 38.0, "n24-in2-vindaloo": 32.0, "n24-in2-samosa": 18.0, "n24-in2-tandoori": 32.0, "n24-in2-rajma": 14.0, "n24-in2-pulao": 14.0, "n24-th2-pad-kra-pao": 28.0, "n24-th2-rod-karry-and": 30.0, "n24-th2-tom-yum": 36.0, "n24-th2-pad-see-ew": 30.0, "n24-th2-cashew": 36.0, "n24-th2-mango-ris": 26.0, "n24-th2-fiskekager": 32.0, "n24-jp2-katsu": 34.0, "n24-jp2-gyoza": 26.0, "n24-jp2-okonomiyaki": 22.0, "n24-jp2-udon": 26.0, "n24-jp2-onigiri": 24.0, "n24-jp2-donburi": 26.0, "n24-ko2-bulgogi": 46.0, "n24-ko2-japchae": 28.0, "n24-ko2-kylling": 32.0, "n24-ko2-pandekage": 16.0, "n24-vi2-foraarsruller": 30.0, "n24-vi2-bun-cha": 30.0, "n24-vi2-citrongraes-kylling": 30.0, "n24-gr2-kleftiko": 80.0, "n24-gr2-pastitsio": 36.0, "n24-gr2-gemista": 24.0, "n24-gr2-avgolemono": 26.0, "n24-me2-hummus-kod": 28.0, "n24-me2-baba": 14.0, "n24-me2-maqluba": 36.0, "n24-me2-kibbeh": 32.0, "n24-ma2-harira": 18.0, "n24-ma2-kefta": 28.0, "n24-fr2-steak-frites": 70.0, "n24-fr2-loegsuppe": 20.0, "n24-fr2-kylling-dijon": 34.0, "n24-fr2-tarte-tatin": 24.0, "n24-es2-chorizo-kartofler": 26.0, "n24-es2-gambas": 38.0, "n24-es2-churros": 18.0, "n24-us2-meatloaf": 34.0, "n24-us2-ribs": 46.0, "n24-us2-clam-chowder": 40.0, "n24-us2-cookies": 18.0, "n24-us2-cornbread": 12.0, "n24-de2-spaetzle": 20.0, "n24-de2-sauerbraten": 44.0, "n24-de2-kartoffelpuffer": 12.0, "n24-hu2-paprikash": 30.0, "n24-se2-janssons": 28.0, "n24-se2-pyttipanna": 20.0, "n24-no2-faarikal": 60.0, "n24-pl-pierogi": 18.0, "n24-pl-bigos": 34.0, "n24-uk-shepherds": 34.0, "n24-uk-english-breakfast": 36.0, "n24-uk-fish-pie": 44.0, "n24-br-feijoada": 34.0, "n24-pe-ceviche": 48.0, "n24-ca-jerk": 32.0});
// Version 62
STD_OPSKRIFTER.push(...[
{id:'n24-ko3-bibimbap-ovn',kat:'Korea',navn:'Bibimbap med oksekød og spejlæg',foto:'',tid:35,portioner:4,tags:[],
 ing:['300 g hakket oksekød', '2 spsk sojasovs', '1 spsk sesamolie', '200 g ris', '2 gulerødder', '150 g spinat', '1 squash', '100 g bønnespirer', '4 æg', '2 spsk gochujang eller sriracha'],
 trin:['Kog risene.', 'Steg kødet med soja og sesamolie.', 'Steg grøntsagerne hver for sig.', 'Læg det hele på risene, og kom spejlæg og chilisovs på.']},
{id:'n24-ko3-kimchi-ris',kat:'Korea',navn:'Kimchi-stegte ris',foto:'',tid:20,portioner:4,tags:['hurtig', 'billig'],
 ing:['400 g kogte ris (kolde)', '200 g kimchi', '150 g bacon', '3 forårsløg', '2 spsk sojasovs', '4 æg', '1 spsk sesamolie'],
 trin:['Steg bacon og kimchi.', 'Kom risene i, og steg dem varme.', 'Smag til med soja og sesamolie.', 'Servér med spejlæg og forårsløg.']},
{id:'n24-ko3-tteokbokki',kat:'Korea',navn:'Krydrede riskager (tteokbokki)',foto:'',tid:25,portioner:4,tags:[],
 ing:['500 g koreanske riskager', '3 spsk gochujang', '1 spsk sukker', '1 spsk sojasovs', '5 dl bouillon', '2 forårsløg', '2 kogte æg'],
 trin:['Kog bouillon med gochujang, sukker og soja.', 'Kom riskagerne i, og kog 10 min., til sovsen er tyk.', 'Tilsæt forårsløg og halverede æg.']},
{id:'n24-ko3-dakgalbi',kat:'Korea',navn:'Dakgalbi (krydret kylling med kål)',foto:'',tid:35,portioner:4,tags:[],
 ing:['600 g kyllingelår uden ben', '3 spsk gochujang', '2 spsk sojasovs', '1 spsk honning', '2 fed hvidløg', '¼ spidskål', '1 sød kartoffel', '1 løg', '200 g ris'],
 trin:['Mariner kyllingen i chilisovs, soja, honning og hvidløg.', 'Steg den med kål, sød kartoffel i tern og løg i 15 min.', 'Servér med ris.']},
{id:'n24-ko3-sundubu',kat:'Korea',navn:'Krydret tofu-gryde (sundubu)',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['400 g blød tofu', '1 løg', '200 g champignon', '2 spsk gochujang', '1 tsk chili', '8 dl grøntsagsbouillon', '2 æg', '2 forårsløg', '200 g ris'],
 trin:['Svits løg og svampe.', 'Rør chilisovs i, og hæld bouillonen ved.', 'Kom tofu i store skeer i, og kog 5 min.', 'Slå æggene i, og drys forårsløg over.']},
{id:'n24-vi3-pho-kylling',kat:'Vietnam',navn:'Pho ga (kyllingesuppe med nudler)',foto:'',tid:45,portioner:4,tags:[],
 ing:['1,5 l hønsebouillon', '400 g kyllingebryst', '1 stk ingefær', '1 løg', '1 kanelstang', '2 stjerneanis', '250 g risnudler', '2 spsk fiskesovs', 'bønnespirer', 'koriander', 'lime'],
 trin:['Kog bouillon med ingefær, løg og krydderier i 20 min., og si den.', 'Kog kyllingen i bouillonen i 12 min., og skær den i skiver.', 'Kog nudlerne.', 'Servér nudler, kylling og bouillon med spirer, urter og lime.']},
{id:'n24-vi3-banh-mi',kat:'Vietnam',navn:'Banh mi (vietnamesisk sandwich)',foto:'',tid:25,portioner:4,tags:[],
 ing:['4 små baguettes', '300 g svinemørbrad', '2 spsk sojasovs', '1 spsk honning', '2 gulerødder', '½ agurk', '3 spsk eddike', '1 spsk sukker', 'koriander', 'mayonnaise', 'chili'],
 trin:['Syltetøj: skær gulerod i strimler, og vend i eddike og sukker.', 'Steg kødet med soja og honning, og skær det tyndt.', 'Smør brødet med mayonnaise.', 'Fyld med kød, grønt, agurk, koriander og chili.']},
{id:'n24-vi3-karamel-svin',kat:'Vietnam',navn:'Karamelliseret svinekød (thit kho)',foto:'',tid:60,portioner:4,tags:[],
 ing:['600 g svinekød i tern', '3 spsk sukker', '3 spsk fiskesovs', '2 dl kokosvand eller vand', '3 fed hvidløg', '4 kogte æg', '200 g ris'],
 trin:['Smelt sukkeret til lys karamel.', 'Kom kød og hvidløg i, og vend godt.', 'Tilsæt fiskesovs og kokosvand, og simr 45 min.', 'Kom æggene i de sidste 10 min., og servér med ris.']},
{id:'n24-vi3-nudelsalat',kat:'Vietnam',navn:'Vietnamesisk nudelsalat med oksekød',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['300 g oksekød i strimler', '1 stængel citrongræs', '2 spsk fiskesovs', '200 g risnudler', 'salat', 'agurk', 'gulerod', 'mynte', 'koriander', '2 limefrugter', '1 spsk sukker', 'peanuts'],
 trin:['Mariner kødet i hakket citrongræs og fiskesovs, og steg det hurtigt.', 'Kog nudlerne, og skyl dem kolde.', 'Lav dressing af lime, fiskesovs, sukker og vand.', 'Læg nudler, grønt, kød og peanuts i skåle med dressing.']},
{id:'n24-ma3-kylling-oliven',kat:'Marokko',navn:'Tagine med kylling, citron og oliven',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '2 løg', '2 fed hvidløg', '1 tsk ingefær', '1 tsk gurkemeje', '1 tsk spidskommen', '1 citron', '100 g grønne oliven', '3 dl bouillon', 'koriander', '200 g couscous'],
 trin:['Brun lårene.', 'Svits løg, hvidløg og krydderier.', 'Kom kylling, citronbåde, oliven og bouillon i, og simr 40 min.', 'Drys koriander over, og servér med couscous.']},
{id:'n24-ma3-lam-abrikos',kat:'Marokko',navn:'Lammetagine med abrikoser',foto:'',tid:120,portioner:4,tags:[],
 ing:['800 g lammeskulder i tern', '2 løg', '1 tsk kanel', '1 tsk ingefær', '1 tsk spidskommen', '150 g tørrede abrikoser', '1 dåse kikærter', '4 dl bouillon', 'mandler', '200 g couscous'],
 trin:['Brun kødet.', 'Svits løg med krydderierne.', 'Kom kød og bouillon i, og simr 1 time.', 'Tilsæt abrikoser og kikærter, og simr 30 min. Drys mandler over.']},
{id:'n24-ma3-zaalouk',kat:'Marokko',navn:'Zaalouk (aubergine-tomatsalat)',foto:'',tid:40,portioner:4,tags:['vegetar', 'billig'],
 ing:['2 auberginer', '4 tomater', '3 fed hvidløg', '1 tsk spidskommen', '1 tsk paprika', '3 spsk olivenolie', 'persille', 'brød'],
 trin:['Skær aubergine og tomat i tern.', 'Kog det i olie med hvidløg og krydderier i 25 min., og mos let.', 'Drys persille over.', 'Servér lun eller kold med brød.']},
{id:'n24-ma3-couscous-groent',kat:'Marokko',navn:'Couscous med syv grøntsager',foto:'',tid:50,portioner:4,tags:['vegetar'],
 ing:['2 gulerødder', '1 squash', '1 sød kartoffel', '¼ hvidkål', '1 løg', '1 dåse kikærter', '1 dåse hakkede tomater', '2 tsk ras el hanout', '7 dl bouillon', '300 g couscous', 'rosiner'],
 trin:['Kog grøntsagerne med tomat, krydderi og bouillon i 25 min.', 'Tilsæt kikærterne.', 'Hæld kogende vand over couscousen, og lad den stå 5 min.', 'Servér med grøntsagerne og rosiner.']},
{id:'n24-ma3-msemen',kat:'Marokko',navn:'Msemen (marokkanske pandekagebrød)',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['300 g hvedemel', '100 g semulje', '1 tsk salt', '2 dl lunkent vand', '50 g smør', 'olie', 'honning'],
 trin:['Ælt mel, semulje, salt og vand til en blød dej.', 'Del i 8, og fold hver kugle til en firkant med smør imellem.', 'Tryk dem flade, og steg dem gyldne på panden.', 'Servér med honning.']},
{id:'n24-de3-schnitzel',kat:'Tyskland',navn:'Jägerschnitzel med svampesovs',foto:'',tid:40,portioner:4,tags:[],
 ing:['4 svineschnitzler', '1 æg', '1 dl rasp', '250 g champignon', '1 løg', '2 dl fløde', '2 dl bouillon', '800 g kartofler', 'smør'],
 trin:['Vend schnitzlerne i æg og rasp, og steg dem gyldne.', 'Steg svampe og løg.', 'Hæld fløde og bouillon ved, og kog ind.', 'Servér med kartofler.']},
{id:'n24-de3-currywurst',kat:'Tyskland',navn:'Currywurst med pommes',foto:'',tid:30,portioner:4,tags:[],
 ing:['8 bratwurst eller grillpølser', '2 dl ketchup', '2 tsk karry', '1 tsk paprika', '1 spsk honning', '800 g frosne pommes frites'],
 trin:['Bag pommes frites i ovnen.', 'Steg pølserne, og skær dem i skiver.', 'Varm ketchup med karry, paprika og honning.', 'Hæld sovsen over pølserne, og drys karry på.']},
{id:'n24-de3-kartoffelsalat',kat:'Tyskland',navn:'Tysk kartoffelsalat med bacon',foto:'',tid:35,portioner:4,tags:[],
 ing:['1 kg nye kartofler', '150 g bacon', '1 rødløg', '3 spsk eddike', '1 dl bouillon', '1 spsk sennep', '3 spsk olie', 'purløg'],
 trin:['Kog kartoflerne, og skær dem i skiver.', 'Steg bacon sprødt.', 'Varm bouillon, eddike, sennep og olie, og hæld det over de lune kartofler.', 'Vend bacon, løg og purløg i.']},
{id:'n24-de3-rouladen',kat:'Tyskland',navn:'Rinderrouladen (oksebryst-roulader)',foto:'',tid:120,portioner:4,tags:[],
 ing:['4 tynde skiver oksekød (inderlår)', '4 tsk sennep', '4 skiver bacon', '1 syltet agurk', '1 løg', '4 dl bouillon', '1 dl rødvin', '1 spsk mel', '800 g kartofler'],
 trin:['Smør kødet med sennep, og læg bacon, agurk og løg på.', 'Rul sammen, og luk med tandstikker.', 'Brun dem, hæld bouillon og vin ved, og simr 1½ time.', 'Jævn sovsen, og servér med kartofler.']},
{id:'n24-de3-apfelstrudel',kat:'Tyskland',navn:'Æblestrudel',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['6 plader filodej', '5 æbler', '75 g sukker', '1 tsk kanel', '50 g rosiner', '50 g rasp', '75 g smør', 'flormelis'],
 trin:['Skær æblerne i tynde skiver, og vend dem i sukker, kanel og rosiner.', 'Læg filoplader i lag med smeltet smør og rasp.', 'Kom fyldet på, og rul sammen.', 'Bag ved 190 grader i 35 min., og drys flormelis over.']},
{id:'n24-no3-kjottkaker',kat:'Norge',navn:'Kjøttkaker i brun sovs',foto:'',tid:50,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '1 æg', '2 spsk kartoffelmel', '1 dl mælk', '½ tsk muskat', '5 dl bouillon', '2 spsk mel', '30 g smør', '1 kg kartofler', 'tyttebær'],
 trin:['Rør fars med æg, kartoffelmel, mælk og muskat.', 'Form store frikadeller, og brun dem.', 'Brun mel i smør, hæld bouillon ved, og læg kødkagerne i. Simr 15 min.', 'Servér med kartofler og tyttebær.']},
{id:'n24-no3-fiskesuppe',kat:'Norge',navn:'Bergensk fiskesuppe',foto:'',tid:40,portioner:4,tags:[],
 ing:['400 g torsk eller sej', '200 g laks', '2 gulerødder', '1 porre', '1 pastinak', '1,2 l fiskebouillon', '2 dl fløde', '2 spsk mel', '20 g smør', 'purløg'],
 trin:['Skær grøntsagerne i strimler, og kog dem i bouillon i 8 min.', 'Jævn med smør og mel.', 'Kom fisken i tern og fløden i, og trække 5 min.', 'Drys purløg over.']},
{id:'n24-no3-laks-ovn',kat:'Norge',navn:'Ovnbagt laks med agurkesalat',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['600 g laks', '1 citron', 'dild', '1 agurk', '2 spsk eddike', '1 spsk sukker', '800 g nye kartofler'],
 trin:['Læg laksen i et fad med citron og dild.', 'Bag ved 200 grader i 18 min.', 'Snit agurken, og vend den i eddike og sukker.', 'Servér med kartofler.']},
{id:'n24-no3-vafler',kat:'Norge',navn:'Norske vafler med brunost',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['4 æg', '50 g sukker', '250 g hvedemel', '1 tsk kardemomme', '5 dl mælk', '100 g smeltet smør', 'brunost', 'syltetøj'],
 trin:['Pisk æg og sukker.', 'Rør mel, kardemomme, mælk og smør i.', 'Bag vaflerne i vaffeljern.', 'Servér med brunost eller syltetøj.']},
{id:'n24-se3-kottbullar',kat:'Sverige',navn:'Svenske köttbullar med flødesovs',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g hakket svin og kalv', '1 løg', '1 æg', '1 dl rasp', '1 dl mælk', '3 dl bouillon', '2 dl fløde', '1 spsk mel', '1 kg kartofler', 'tyttebær'],
 trin:['Rør farsen, og form små boller.', 'Steg dem gyldne.', 'Lav sovs af mel, bouillon og fløde i panden.', 'Servér med kartoffelmos og tyttebær.']},
{id:'n24-se3-laksepudding',kat:'Sverige',navn:'Laxpudding (laks og kartoffelgratin)',foto:'',tid:70,portioner:4,tags:[],
 ing:['800 g kartofler', '300 g røget laks', '1 løg', 'dild', '4 æg', '5 dl mælk', '20 g smør'],
 trin:['Skær kartoflerne i tynde skiver.', 'Læg kartofler, laks, løg og dild i lag i et fad.', 'Pisk æg og mælk, og hæld det over.', 'Bag ved 200 grader i 50 min., og servér med smeltet smør.']},
{id:'n24-se3-kanelboller',kat:'Sverige',navn:'Kanelbullar (svenske kanelsnegle)',foto:'',tid:120,portioner:4,tags:['vegetar'],
 ing:['25 g gær', '2,5 dl lunken mælk', '75 g smør', '50 g sukker', '1 tsk kardemomme', '450 g hvedemel', 'fyld: 100 g smør, 75 g sukker, 2 spsk kanel', '1 æg', 'perlesukker'],
 trin:['Ælt dejen, og lad den hæve 45 min.', 'Rul den ud, smør fyldet på, og rul sammen.', 'Skær i skiver, læg i papirforme, og lad dem efterhæve.', 'Pensl med æg, drys perlesukker på, og bag ved 225 grader i 8–10 min.']},
{id:'n24-pl2-zurek',kat:'Polen',navn:'Zurek (polsk surbrødssuppe med pølse)',foto:'',tid:45,portioner:4,tags:[],
 ing:['300 g røget pølse', '1 løg', '3 kartofler', '1,2 l bouillon', '3 dl kærnemælk', '2 spsk mel', '2 fed hvidløg', '1 tsk merian', '4 kogte æg'],
 trin:['Kog løg, kartofler og pølse i bouillon i 20 min.', 'Pisk kærnemælk og mel, og rør det i.', 'Smag til med hvidløg og merian.', 'Servér med halve æg.']},
{id:'n24-pl2-golabki',kat:'Polen',navn:'Golabki (kålruller i tomatsovs)',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 hvidkål', '500 g hakket svin', '150 g kogte ris', '1 løg', '1 æg', '1 dåse hakkede tomater', '2 dl bouillon', '1 dl creme fraiche'],
 trin:['Kog kålbladene bløde.', 'Rør fars med ris, løg og æg.', 'Rul fyld i bladene, og læg dem i et fad.', 'Hæld tomat og bouillon over, og bag ved 180 grader i 1 time. Servér med creme fraiche.']},
{id:'n24-pl2-kotlet',kat:'Polen',navn:'Kotlet schabowy (polsk paneret kotelet)',foto:'',tid:35,portioner:4,tags:[],
 ing:['4 svinekoteletter uden ben', '1 æg', '1 dl rasp', '2 spsk mel', '1 kg kartofler', '½ hvidkål', '2 spsk eddike', 'smør'],
 trin:['Bank koteletterne tynde, og vend dem i mel, æg og rasp.', 'Steg dem gyldne i smør.', 'Kog kartoflerne.', 'Servér med en kålsalat vendt i eddike.']},
{id:'n24-pl2-placki',kat:'Polen',navn:'Placki (polske kartoffelpandekager)',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 kg kartofler', '1 løg', '1 æg', '3 spsk mel', 'olie', 'creme fraiche'],
 trin:['Riv kartofler og løg, og pres væden fra.', 'Rør æg, mel og salt i.', 'Steg tynde pandekager sprøde.', 'Servér med creme fraiche.']},
{id:'n24-uk2-fish-chips',kat:'England',navn:'Paneret fisk med pommes frites og ærtemos',foto:'',tid:45,portioner:4,tags:[],
 ing:['600 g torsk', '150 g hvedemel', '1 tsk bagepulver', '2 dl kold øl eller danskvand', '1 kg kartofler', '300 g ærter', '1 citron', 'olie'],
 trin:['Skær kartoflerne i tykke stave, og bag dem i ovnen i 35 min.', 'Rør dej af mel, bagepulver og øl.', 'Dyp fisken i dejen, og steg den gylden i olie.', 'Kog og mos ærterne, og servér med citron.']},
{id:'n24-uk2-sunday-roast',kat:'England',navn:'Engelsk søndagssteg med Yorkshire pudding',foto:'',tid:120,portioner:4,tags:[],
 ing:['1,2 kg oksesteg', '1 kg kartofler', '4 gulerødder', '2 æg', '100 g mel', '2 dl mælk', '4 dl bouillon', '2 spsk olie'],
 trin:['Steg kødet ved 200 grader i 15 min., derefter 160 grader til 58 grader i midten.', 'Bag kartofler og gulerødder i olie.', 'Pisk æg, mel og mælk, og bag i varm olie i muffinform i 20 min.', 'Lav sovs af stegeskyen og bouillonen.']},
{id:'n24-uk2-cottage',kat:'England',navn:'Engelsk kødtærte med kartoffelmos og cheddar',foto:'',tid:75,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '1 løg', '2 gulerødder', '2 spsk worcestershiresovs', '3 dl bouillon', '1 kg kartofler', '2 dl mælk', '100 g cheddar'],
 trin:['Brun kød, løg og gulerødder.', 'Tilsæt worcestershiresovs og bouillon, og simr 20 min.', 'Kom det i et fad med kartoffelmos ovenpå og cheddar.', 'Bag ved 200 grader i 25 min.']},
{id:'n24-uk2-scones',kat:'England',navn:'Engelske scones med marmelade',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['300 g hvedemel', '3 tsk bagepulver', '50 g smør', '1 spsk sukker', '2 dl mælk', 'marmelade', 'smør'],
 trin:['Smuldr smør i mel, bagepulver og sukker.', 'Rør mælken i.', 'Tryk dejen flad, og stik runde scones ud.', 'Bag ved 225 grader i 12 min., og servér med smør og marmelade.']},
{id:'n24-uk2-crumble',kat:'England',navn:'Æblesmuldrekage med vaniljesovs',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['6 æbler', '2 spsk sukker', '1 tsk kanel', '100 g mel', '75 g smør', '75 g sukker', '50 g havregryn', 'vaniljesovs'],
 trin:['Skær æblerne i tern, og vend dem i sukker og kanel i et fad.', 'Smuldr mel, smør, sukker og havregryn.', 'Drys det over æblerne.', 'Bag ved 200 grader i 30 min., og servér med vaniljesovs.']},
{id:'n24-hu3-langos',kat:'Ungarn',navn:'Lángos (ungarsk stegt brød)',foto:'',tid:90,portioner:4,tags:['vegetar'],
 ing:['25 g gær', '3 dl lunkent vand', '500 g hvedemel', '1 tsk salt', 'olie', '2 dl creme fraiche', '150 g revet ost', '2 fed hvidløg'],
 trin:['Ælt dejen, og lad den hæve 1 time.', 'Tryk flade brød ud.', 'Steg dem i olie, til de er gyldne.', 'Smør med hvidløg og creme fraiche, og drys ost over.']},
{id:'n24-hu3-lecso',kat:'Ungarn',navn:'Lecsó (peberfrugt-tomatgryde)',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['4 peberfrugter', '2 løg', '4 tomater', '2 tsk paprika', '2 spsk olie', '4 æg', 'brød'],
 trin:['Svits løgene.', 'Tilsæt peberfrugt i strimler og paprika.', 'Kom tomaterne i, og simr 15 min.', 'Rør æggene i til sidst, og servér med brød.']},
{id:'n24-br2-moqueca',kat:'Brasilien',navn:'Moqueca (brasiliansk fiskegryde)',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g hvid fisk', '200 g rejer', '1 løg', '2 peberfrugter', '3 tomater', '1 dåse kokosmælk', '2 limefrugter', '2 fed hvidløg', 'koriander', '200 g ris'],
 trin:['Mariner fisken i lime og hvidløg.', 'Læg løg, peberfrugt og tomat i lag i en gryde med fisken.', 'Hæld kokosmælk over, og simr 15 min.', 'Tilsæt rejer, drys koriander over, og servér med ris.']},
{id:'n24-br2-pao-queijo',kat:'Brasilien',navn:'Pão de queijo (brasilianske ostebrød)',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['250 g tapiokamel', '1,5 dl mælk', '50 g smør', '1 æg', '100 g revet parmesan eller ost'],
 trin:['Kog mælk og smør, og rør det i tapiokamelet.', 'Rør æg og ost i.', 'Form små kugler.', 'Bag ved 200 grader i 20 min.']},
{id:'n24-pe2-lomo',kat:'Peru',navn:'Lomo saltado (oksekød med pommes)',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g oksefilet eller tyksteg', '1 rødløg', '3 tomater', '3 spsk sojasovs', '1 spsk eddike', '1 chili', '600 g frosne pommes frites', '200 g ris', 'koriander'],
 trin:['Bag pommes frites.', 'Steg kødet i strimler ved høj varme.', 'Tilsæt løg, tomat, chili, soja og eddike.', 'Vend pommes i, og servér med ris og koriander.']},
{id:'n24-pe2-aji-gallina',kat:'Peru',navn:'Ají de gallina (kylling i cremet chilisovs)',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 løg', '2 fed hvidløg', '2 spsk gul chilipasta eller 1 tsk chili + gurkemeje', '3 skiver toastbrød', '3 dl mælk', '50 g valnødder', '50 g parmesan', '200 g ris', '2 kogte æg'],
 trin:['Kog kyllingen, og pil den.', 'Blend brød, mælk og nødder.', 'Svits løg, hvidløg og chili, og rør blandingen og osten i.', 'Vend kyllingen i, og servér med ris og æg.']},
{id:'n24-ca2-ris-bonner',kat:'Caribien',navn:'Caribiske ris og bønner med kokos',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['300 g ris', '1 dåse kidneybønner', '1 dåse kokosmælk', '3 dl vand', '2 forårsløg', '1 fed hvidløg', '1 tsk timian', '½ tsk allehånde'],
 trin:['Kom alt i en gryde.', 'Kog op, læg låg på, og kog ved svag varme i 18 min.', 'Lad det stå 5 min., og rør det løst.']},
{id:'n24-ca2-rejekarry',kat:'Caribien',navn:'Caribisk karry med rejer og mango',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g rejer', '1 løg', '2 fed hvidløg', '2 tsk karry', '1 dåse kokosmælk', '1 mango', '1 chili', '1 lime', '200 g ris'],
 trin:['Svits løg, hvidløg og karry.', 'Hæld kokosmælk ved, og kog 5 min.', 'Kom rejer, mango og chili i, og kog 3 min.', 'Smag til med lime, og servér med ris.']},
{id:'n24-jp3-teriyaki-laks',kat:'Japan',navn:'Teriyaki-laks med ris og edamame',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['4 laksefileter', '4 spsk sojasovs', '2 spsk mirin eller honning', '1 tsk ingefær', '200 g ris', '200 g edamamebønner', 'sesamfrø'],
 trin:['Kog risene og bønnerne.', 'Steg laksen.', 'Hæld soja, mirin og ingefær på panden, og lad det koge ind.', 'Drys sesam over.']},
{id:'n24-jp3-yakisoba',kat:'Japan',navn:'Yakisoba (stegte nudler)',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g nudler', '300 g svinekød i strimler', '¼ spidskål', '1 gulerod', '1 løg', '4 spsk yakisoba- eller worcestershiresovs', '1 spsk sojasovs'],
 trin:['Kog nudlerne.', 'Steg kød og grøntsager.', 'Vend nudler og sovsene i.', 'Servér straks.']}
]);
Object.assign(CA_PRIS,{"n24-ko3-bibimbap-ovn": 32.0, "n24-ko3-kimchi-ris": 18.0, "n24-ko3-tteokbokki": 22.0, "n24-ko3-dakgalbi": 30.0, "n24-ko3-sundubu": 20.0, "n24-vi3-pho-kylling": 32.0, "n24-vi3-banh-mi": 26.0, "n24-vi3-karamel-svin": 28.0, "n24-vi3-nudelsalat": 32.0, "n24-ma3-kylling-oliven": 34.0, "n24-ma3-lam-abrikos": 52.0, "n24-ma3-zaalouk": 14.0, "n24-ma3-couscous-groent": 20.0, "n24-ma3-msemen": 10.0, "n24-de3-schnitzel": 36.0, "n24-de3-currywurst": 22.0, "n24-de3-kartoffelsalat": 18.0, "n24-de3-rouladen": 48.0, "n24-de3-apfelstrudel": 22.0, "n24-no3-kjottkaker": 28.0, "n24-no3-fiskesuppe": 44.0, "n24-no3-laks-ovn": 46.0, "n24-no3-vafler": 14.0, "n24-se3-kottbullar": 30.0, "n24-se3-laksepudding": 36.0, "n24-se3-kanelboller": 18.0, "n24-pl2-zurek": 22.0, "n24-pl2-golabki": 28.0, "n24-pl2-kotlet": 28.0, "n24-pl2-placki": 12.0, "n24-uk2-fish-chips": 40.0, "n24-uk2-sunday-roast": 70.0, "n24-uk2-cottage": 32.0, "n24-uk2-scones": 12.0, "n24-uk2-crumble": 18.0, "n24-hu3-langos": 14.0, "n24-hu3-lecso": 16.0, "n24-br2-moqueca": 46.0, "n24-br2-pao-queijo": 14.0, "n24-pe2-lomo": 44.0, "n24-pe2-aji-gallina": 30.0, "n24-ca2-ris-bonner": 14.0, "n24-ca2-rejekarry": 38.0, "n24-jp3-teriyaki-laks": 46.0, "n24-jp3-yakisoba": 24.0});
// Version 63
STD_OPSKRIFTER.push(...[
{id:'n24-dk5-hakkebof',kat:'Danske klassikere',navn:'Hakkebøf med bløde løg og brun sovs',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '2 løg', '30 g smør', '2 dl bouillon', '1 dl fløde', '1 kg kartofler', 'syltede rødbeder'],
 trin:['Form 4 bøffer, og steg dem 4 min. på hver side.', 'Steg løgene bløde og brune i smør.', 'Hæld bouillon og fløde på panden, og kog sovsen ind.', 'Servér med kartofler, løg og rødbeder.']},
{id:'n24-dk5-forloren-hare',kat:'Danske klassikere',navn:'Forloren hare med waldorfsalat',foto:'',tid:80,portioner:4,tags:[],
 ing:['600 g hakket kalv og flæsk', '1 æg', '1 dl rasp', '1 dl mælk', '1 løg', '6 skiver bacon', '3 dl fløde', '1 kg kartofler', '2 æbler', '2 stænger selleri', '50 g valnødder', '1 dl creme fraiche'],
 trin:['Rør farsen, form et brød, og læg bacon over.', 'Steg ved 200 grader i 50 min., og hæld fløden om det de sidste 20 min.', 'Lav waldorfsalat af æble, selleri, nødder og creme fraiche.', 'Servér med kartofler og flødesovsen.']},
{id:'n24-dk5-moerbradgryde',kat:'Danske klassikere',navn:'Mørbradgryde med champignon',foto:'',tid:40,portioner:4,tags:[],
 ing:['1 svinemørbrad', '250 g champignon', '1 løg', '2 dl fløde', '1 dl bouillon', '1 spsk tomatpuré', '1 tsk paprika', '300 g ris'],
 trin:['Skær mørbraden i skiver, og brun dem.', 'Steg svampe og løg.', 'Tilsæt fløde, bouillon, puré og paprika, og simr 10 min.', 'Servér med ris.']},
{id:'n24-dk5-medister',kat:'Danske klassikere',navn:'Medisterpølse med stuvet hvidkål',foto:'',tid:45,portioner:4,tags:[],
 ing:['600 g medisterpølse', '½ hvidkål', '30 g smør', '3 spsk mel', '5 dl mælk', 'muskat', '1 kg kartofler'],
 trin:['Steg pølsen langsomt i 20 min.', 'Kog kålen i strimler i 5 min.', 'Lav en hvid sovs, og vend kålen i med muskat.', 'Servér med kartofler.']},
{id:'n24-dk5-biksemad',kat:'Danske klassikere',navn:'Biksemad med spejlæg',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['800 g kogte kartofler', '400 g kødrester', '2 løg', '30 g smør', '4 æg', 'rødbeder', 'worcestershiresovs'],
 trin:['Skær kartofler, kød og løg i tern.', 'Steg det i smør, til det er sprødt.', 'Steg spejlæg.', 'Servér med rødbeder og et skvæt worcestershiresovs.']},
{id:'n24-dk5-frikadeller',kat:'Danske klassikere',navn:'Frikadeller med kartoffelsalat',foto:'',tid:50,portioner:4,tags:[],
 ing:['500 g hakket svinekød', '1 løg', '1 æg', '3 spsk mel', '1,5 dl mælk', '1 kg nye kartofler', '1 dl creme fraiche', '1 dl mayonnaise', '1 rødløg', 'purløg'],
 trin:['Rør farsen, og steg frikadellerne.', 'Kog kartoflerne, og lad dem køle lidt.', 'Rør creme fraiche, mayonnaise, løg og purløg, og vend kartoflerne i.']},
{id:'n24-dk5-fiskefrikadeller',kat:'Danske klassikere',navn:'Fiskefrikadeller med remoulade',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g hakket fisk (sej eller torsk)', '1 æg', '1 løg', '2 spsk mel', '1 dl mælk', 'dild', '800 g kartofler', 'remoulade', 'citron'],
 trin:['Rør fars af fisk, æg, løg, mel, mælk og dild.', 'Steg frikadellerne i smør.', 'Kog kartoflerne.', 'Servér med remoulade og citron.']},
{id:'n24-dk5-hvidkaalsrouletter',kat:'Danske klassikere',navn:'Kålrouletter med flødesovs',foto:'',tid:75,portioner:4,tags:[],
 ing:['1 hvidkål', '500 g hakket svinekød', '1 æg', '1 løg', '1 dl mælk', '4 dl bouillon', '1 dl fløde', '1 kg kartofler'],
 trin:['Kog kålbladene bløde.', 'Rør farsen, og rul den ind i bladene.', 'Brun rouletterne, hæld bouillon ved, og simr 40 min.', 'Jævn sovsen med fløde, og servér med kartofler.']},
{id:'n24-kin3-sur-sod',kat:'Kinesisk',navn:'Sursød svinekød',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g svinekød i tern', '3 spsk maizena', '1 æg', '1 peberfrugt', '1 løg', '1 dåse ananas', '3 spsk ketchup', '3 spsk eddike', '2 spsk sukker', '2 spsk sojasovs', '300 g ris', 'olie'],
 trin:['Vend kødet i æg og maizena, og steg det sprødt.', 'Steg peberfrugt, løg og ananas.', 'Rør ketchup, eddike, sukker, soja og ananassaft til en sovs, og jævn den.', 'Vend kødet i, og servér med ris.']},
{id:'n24-kin3-oksekod-broccoli',kat:'Kinesisk',navn:'Oksekød med broccoli i østerssovs',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['400 g oksekød i strimler', '1 broccoli', '2 fed hvidløg', '3 spsk østerssovs', '2 spsk sojasovs', '1 tsk sukker', '1 tsk maizena', '300 g ris'],
 trin:['Steg kødet hurtigt, og tag det af.', 'Steg broccoli og hvidløg.', 'Rør sovsene, sukker og maizena med lidt vand, og hæld det på.', 'Kom kødet tilbage, og servér med ris.']},
{id:'n24-kin3-forarsruller',kat:'Kinesisk',navn:'Sprøde forårsruller i ovn',foto:'',tid:50,portioner:4,tags:[],
 ing:['12 plader forårsrulledej eller filodej', '200 g hakket svinekød', '¼ spidskål', '1 gulerod', '100 g bønnespirer', '2 spsk sojasovs', 'olie', 'sød chilisovs'],
 trin:['Steg kød og snittede grøntsager med soja.', 'Kom fyld på pladerne, og rul dem stramt.', 'Pensl med olie, og bag ved 210 grader i 20 min.', 'Servér med sød chilisovs.']},
{id:'n24-kin3-stegte-ris',kat:'Kinesisk',navn:'Kinesiske stegte ris med skinke og æg',foto:'',tid:20,portioner:4,tags:['hurtig', 'billig'],
 ing:['400 g kogte ris (kolde)', '150 g skinke', '3 æg', '150 g ærter', '3 forårsløg', '3 spsk sojasovs', '1 spsk olie'],
 trin:['Steg æggene som røræg, og tag dem af.', 'Steg skinke og ærter.', 'Kom risene i, og steg dem varme.', 'Vend æg, soja og forårsløg i.']},
{id:'n24-kin3-honningkylling',kat:'Kinesisk',navn:'Honning-sesamkylling',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '3 spsk maizena', '3 spsk honning', '3 spsk sojasovs', '2 fed hvidløg', '1 spsk sesamfrø', '300 g ris', 'olie'],
 trin:['Vend kyllingen i maizena, og steg den sprød.', 'Kog honning, soja og hvidløg til en tyk sovs.', 'Vend kyllingen i, og drys sesam over.', 'Servér med ris.']},
{id:'n24-des5-chokoladefondant',kat:'Kage & dessert',navn:'Chokoladefondant med flydende midte',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['100 g mørk chokolade', '100 g smør', '2 æg', '2 æggeblommer', '75 g sukker', '30 g hvedemel'],
 trin:['Smelt chokolade og smør.', 'Pisk æg, blommer og sukker luftigt, og vend chokolade og mel i.', 'Fordel i smurte forme.', 'Bag ved 220 grader i 8–9 min., og vend dem ud.']},
{id:'n24-des5-pandekager',kat:'Kage & dessert',navn:'Tynde pandekager med is og syltetøj',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['3 æg', '2 dl hvedemel', '4 dl mælk', '2 spsk sukker', '30 g smeltet smør', 'syltetøj', 'vaniljeis'],
 trin:['Rør mel og mælk, og pisk æg, sukker og smør i.', 'Steg tynde pandekager.', 'Servér med syltetøj og is.']},
{id:'n24-des5-cheesecake',kat:'Kage & dessert',navn:'Bagt ostekage (New York cheesecake)',foto:'',tid:90,portioner:4,tags:['vegetar'],
 ing:['200 g digestive-kiks', '75 g smør', '600 g flødeost', '150 g sukker', '3 æg', '1 dl creme fraiche', '1 citron', '1 tsk vanilje'],
 trin:['Knus kiksene, bland dem med smeltet smør, og tryk i bunden af en springform.', 'Rør flødeost, sukker, æg, creme fraiche, citronskal og vanilje.', 'Hæld det over, og bag ved 160 grader i 60 min.', 'Lad den køle i ovnen, og stil den koldt natten over.']},
{id:'n24-des5-trifli',kat:'Kage & dessert',navn:'Trifli med makroner og bær',foto:'',tid:20,portioner:4,tags:['vegetar'],
 ing:['2 dl vaniljecreme', '2,5 dl piskefløde', '100 g makroner', '300 g bær', '2 spsk sukker'],
 trin:['Pisk fløden.', 'Læg makroner, bær, creme og flødeskum i lag i glas.', 'Pynt med bær.']},
{id:'n24-des5-banansplit',kat:'Kage & dessert',navn:'Bananasplit',foto:'',tid:10,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['4 bananer', '12 kugler is', '1 dl chokoladesovs', '1 dl flødeskum', 'nødder', 'cocktailbær'],
 trin:['Flæk bananerne på langs.', 'Læg 3 kugler is imellem.', 'Kom chokoladesovs, flødeskum og nødder på.']},
{id:'n24-des5-brownies',kat:'Kage & dessert',navn:'Brownies med valnødder',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['200 g mørk chokolade', '200 g smør', '300 g sukker', '4 æg', '100 g hvedemel', '100 g valnødder'],
 trin:['Smelt chokolade og smør.', 'Rør sukker og æg i.', 'Vend mel og nødder i.', 'Bag i en bradepande ved 175 grader i 25 min.']},
{id:'n24-des5-is-hjemme',kat:'Kage & dessert',navn:'Hjemmelavet vaniljeis uden maskine',foto:'',tid:20,portioner:4,tags:['vegetar'],
 ing:['4 æggeblommer', '100 g sukker', '4 dl piskefløde', '1 vaniljestang'],
 trin:['Pisk blommer og sukker hvidt.', 'Pisk fløden let, og vend den i med vaniljekorn.', 'Hæld det i en form, og frys i 6 timer.']},
{id:'n24-bil5-linsesuppe',kat:'Billigt & sundt',navn:'Røde linser med kokos og spinat',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g røde linser', '1 løg', '2 fed hvidløg', '2 tsk karry', '1 dåse kokosmælk', '1 dåse hakkede tomater', '150 g spinat', '200 g ris'],
 trin:['Svits løg, hvidløg og karry.', 'Tilsæt linser, kokosmælk, tomat og 3 dl vand, og kog 15 min.', 'Rør spinaten i.', 'Servér med ris.']},
{id:'n24-bil5-boennechili',kat:'Billigt & sundt',navn:'Bønnechili sin carne',foto:'',tid:40,portioner:4,tags:['vegetar', 'billig'],
 ing:['2 dåser kidneybønner', '1 dåse sorte bønner', '1 løg', '1 peberfrugt', '2 dåser hakkede tomater', '2 tsk spidskommen', '1 tsk chili', '300 g ris', 'creme fraiche'],
 trin:['Svits løg og peberfrugt med krydderier.', 'Tilsæt bønner og tomat, og simr 25 min.', 'Servér med ris og creme fraiche.']},
{id:'n24-bil5-kyllingesuppe',kat:'Billigt & sundt',navn:'Hverdagens kyllingesuppe med nudler',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['4 kyllingeoverlår', '2 gulerødder', '1 porre', '2 stænger selleri', '1,5 l bouillon', '150 g suppenudler', 'persille'],
 trin:['Kog kyllingen i bouillon i 25 min., og pil kødet.', 'Kom grøntsager i, og kog 8 min.', 'Tilsæt nudler og kød, og kog 4 min.', 'Drys persille over.']},
{id:'n24-bil5-ovnkartofler-aeg',kat:'Billigt & sundt',navn:'Bagekartofler med hytteost og æg',foto:'',tid:60,portioner:4,tags:['vegetar', 'billig'],
 ing:['4 store bagekartofler', '250 g hytteost', '4 æg', 'purløg', 'salat'],
 trin:['Bag kartoflerne ved 200 grader i 50 min.', 'Kog æggene, og hak dem.', 'Flæk kartoflerne, og fyld dem med hytteost, æg og purløg.', 'Servér med salat.']},
{id:'n24-it3-ossobuco',kat:'Italien',navn:'Ossobuco med gremolata',foto:'',tid:150,portioner:4,tags:[],
 ing:['4 skiver kalveskank', '1 løg', '2 gulerødder', '2 stænger selleri', '1 dåse hakkede tomater', '2 dl hvidvin eller bouillon', '3 dl bouillon', '1 citron', 'persille', '1 fed hvidløg', '200 g risotto-ris'],
 trin:['Brun kødet, og tag det af.', 'Svits grøntsagerne, tilsæt tomat, vin og bouillon, og læg kødet i.', 'Simr under låg i 2 timer.', 'Hak citronskal, persille og hvidløg til gremolata, og drys det over.']},
{id:'n24-in3-chana',kat:'Indien',navn:'Chana masala (kikærtekarry)',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['2 dåser kikærter', '1 løg', '2 fed hvidløg', '1 stk ingefær', '2 tsk garam masala', '1 tsk spidskommen', '1 dåse hakkede tomater', 'koriander', '200 g ris'],
 trin:['Svits løg, hvidløg og ingefær.', 'Tilsæt krydderier og tomat, og kog 5 min.', 'Kom kikærterne i, og simr 15 min.', 'Drys koriander over, og servér med ris.']},
{id:'n24-gr3-moussaka',kat:'Grækenland',navn:'Moussaka',foto:'',tid:90,portioner:4,tags:[],
 ing:['2 auberginer', '500 g hakket lam eller okse', '1 løg', '1 dåse hakkede tomater', '1 tsk kanel', '50 g smør', '50 g mel', '5 dl mælk', '1 æg', '50 g parmesan', 'olie'],
 trin:['Skær auberginerne i skiver, og bag dem i olie.', 'Brun kød og løg med tomat og kanel.', 'Lav béchamel med ægget.', 'Læg aubergine, kød og sovs i lag, drys ost på, og bag ved 180 grader i 45 min.']},
{id:'n24-me3-shawarma',kat:'Mellemøsten',navn:'Kyllingeshawarma i pita',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g kyllingelår uden ben', '1 dl yoghurt', '2 tsk spidskommen', '1 tsk paprika', '1 tsk kanel', '2 fed hvidløg', '1 citron', '4 pitabrød', 'salat', 'tomat', 'agurk', 'hvidløgsdressing'],
 trin:['Mariner kyllingen i yoghurt, krydderier, hvidløg og citron.', 'Bag den ved 220 grader i 25 min., og skær den i strimler.', 'Fyld pitabrødene med kylling, grønt og dressing.']},
{id:'n24-us3-mac-cheese',kat:'USA',navn:'Makaroni med ostesovs i ovn',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['400 g makaroni', '40 g smør', '3 spsk mel', '6 dl mælk', '200 g revet cheddar', '1 tsk sennep', '3 spsk rasp'],
 trin:['Kog makaronien.', 'Lav ostesovs af smør, mel, mælk, ost og sennep.', 'Vend makaronien i, og kom det i et fad.', 'Drys rasp over, og bag ved 200 grader i 20 min.']},
{id:'n24-us3-pulled-pork',kat:'USA',navn:'Burger med trævlet svinekød og coleslaw',foto:'',tid:300,portioner:4,tags:[],
 ing:['1,5 kg svinenakke', '2 tsk paprika', '1 spsk brun farin', '1 tsk hvidløgspulver', '3 dl barbecuesovs', '8 burgerboller', '¼ hvidkål', '2 gulerødder', '1 dl mayonnaise'],
 trin:['Gnid kødet med krydderierne.', 'Steg under låg ved 140 grader i 5 timer.', 'Pil kødet, og vend det i barbecuesovs.', 'Servér i boller med coleslaw af kål, gulerod og mayonnaise.']},
{id:'n24-mx3-enchiladas',kat:'Mexicansk & street food',navn:'Enchiladas med kylling og ost',foto:'',tid:50,portioner:4,tags:[],
 ing:['8 tortillas', '400 g kogt kylling', '1 dåse sorte bønner', '1 løg', '4 dl tomatsovs', '1 tsk spidskommen', '1 tsk chili', '150 g revet ost', 'creme fraiche'],
 trin:['Steg løg med krydderier, og vend kylling og bønner i.', 'Fyld tortillaerne, og rul dem.', 'Læg dem i et fad, og hæld tomatsovs og ost over.', 'Bag ved 200 grader i 20 min.']}
]);
Object.assign(CA_PRIS,{"n24-dk5-hakkebof": 30.0, "n24-dk5-forloren-hare": 32.0, "n24-dk5-moerbradgryde": 40.0, "n24-dk5-medister": 24.0, "n24-dk5-biksemad": 18.0, "n24-dk5-frikadeller": 26.0, "n24-dk5-fiskefrikadeller": 28.0, "n24-dk5-hvidkaalsrouletter": 28.0, "n24-kin3-sur-sod": 28.0, "n24-kin3-oksekod-broccoli": 38.0, "n24-kin3-forarsruller": 20.0, "n24-kin3-stegte-ris": 16.0, "n24-kin3-honningkylling": 28.0, "n24-des5-chokoladefondant": 20.0, "n24-des5-pandekager": 12.0, "n24-des5-cheesecake": 38.0, "n24-des5-trifli": 24.0, "n24-des5-banansplit": 16.0, "n24-des5-brownies": 20.0, "n24-des5-is-hjemme": 20.0, "n24-bil5-linsesuppe": 12.0, "n24-bil5-boennechili": 14.0, "n24-bil5-kyllingesuppe": 18.0, "n24-bil5-ovnkartofler-aeg": 12.0, "n24-it3-ossobuco": 60.0, "n24-in3-chana": 14.0, "n24-gr3-moussaka": 36.0, "n24-me3-shawarma": 30.0, "n24-us3-mac-cheese": 20.0, "n24-us3-pulled-pork": 40.0, "n24-mx3-enchiladas": 28.0});
// Version 64
STD_OPSKRIFTER.push(...[
{id:'n24-fi6-torsk-sennepssovs',kat:'Fisk',navn:'Kogt torsk med sennepssovs og æg',foto:'',tid:40,portioner:4,tags:[],
 ing:['800 g torskefilet', '1 kg kartofler', '30 g smør', '3 spsk mel', '4 dl mælk', '2 spsk grov sennep', '2 kogte æg', 'persille'],
 trin:['Kog kartoflerne.', 'Pocher torsken i letsaltet vand i 6 min.', 'Lav en sovs af smør, mel og mælk, og rør sennep i.', 'Servér med hakket æg og persille.']},
{id:'n24-fi6-laks-pesto',kat:'Fisk',navn:'Laks med pesto og cherrytomater i fad',foto:'',tid:30,portioner:4,tags:['let', 'hurtig'],
 ing:['600 g laks', '4 spsk pesto', '250 g cherrytomater', '1 squash', '200 g couscous'],
 trin:['Læg laksen i et fad, og smør pesto på.', 'Kom tomater og squash i skiver omkring.', 'Bag ved 200 grader i 18 min.', 'Servér med couscous.']},
{id:'n24-fi6-makrel-rugbrod',kat:'Fisk',navn:'Lun makrel i tomat på rugbrød med æg',foto:'',tid:10,portioner:4,tags:['hurtig', 'billig'],
 ing:['2 dåser makrel i tomat', '8 skiver rugbrød', '2 kogte æg', '1 rødløg', 'purløg'],
 trin:['Varm makrellen.', 'Kom den på rugbrødet.', 'Pynt med æg, løg og purløg.']},
{id:'n24-fi6-rejer-avocado',kat:'Fisk',navn:'Rejecocktail med avocado',foto:'',tid:15,portioner:4,tags:['let'],
 ing:['300 g rejer', '1 avocado', 'salat', '1 dl creme fraiche', '2 spsk ketchup', '1 citron', 'dild', 'ristet brød'],
 trin:['Rør creme fraiche, ketchup og citron.', 'Læg salat, avocado og rejer i glas.', 'Kom dressingen over, og pynt med dild.']},
{id:'n24-ky6-kylling-ovn-citron',kat:'Kød & fars',navn:'Citronkylling i fad med kartofler',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '1 kg kartofler', '2 citroner', '4 fed hvidløg', '2 tsk timian', '3 spsk olivenolie'],
 trin:['Skær kartoflerne i både.', 'Kom kylling, kartofler, citronbåde og hvidløg i et fad.', 'Dryp med olie, og krydr med timian, salt og peber.', 'Bag ved 200 grader i 50 min.']},
{id:'n24-ky6-kyllingepande',kat:'Kød & fars',navn:'Kyllingepande med fløde og soltørrede tomater',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 løg', '2 fed hvidløg', '75 g soltørrede tomater', '2 dl fløde', '100 g spinat', '50 g parmesan', '400 g pasta'],
 trin:['Steg kyllingen i strimler.', 'Tilsæt løg, hvidløg og tomater.', 'Hæld fløde og spinat ved, og rør parmesan i.', 'Servér med pasta.']},
{id:'n24-ky6-kyllingespyd',kat:'Kød & fars',navn:'Kyllingespyd med tzatziki',foto:'',tid:40,portioner:4,tags:['let'],
 ing:['600 g kyllingebryst', '1 citron', '1 tsk oregano', '2 spsk olie', '1 peberfrugt', '1 rødløg', '2 dl græsk yoghurt', '½ agurk', '1 fed hvidløg', 'pitabrød'],
 trin:['Skær kylling og grønt i stykker, og vend det i citron, oregano og olie.', 'Sæt det på spyd, og steg eller grill det 12 min.', 'Riv agurken, og rør den i yoghurt med hvidløg.', 'Servér med pita.']},
{id:'n24-ky6-svinekam',kat:'Kød & fars',navn:'Svinekam med svær og rødkål',foto:'',tid:150,portioner:4,tags:[],
 ing:['1,5 kg svinekam med svær', '1 kg kartofler', '1 glas rødkål', '3 dl bouillon', '1 dl fløde', '1 spsk mel', 'salt'],
 trin:['Rids sværen, og gnid med salt.', 'Steg ved 160 grader i 1½ time, derefter 250 grader til sværen popper.', 'Lav sovs af skyen, bouillon og fløde.', 'Servér med kartofler og rødkål.']},
{id:'n24-ky6-kalkun-gryde',kat:'Kød & fars',navn:'Kalkungryde med svampe og estragon',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g kalkunbryst', '250 g champignon', '1 løg', '2 dl fløde', '1 dl bouillon', '1 tsk estragon', '300 g ris'],
 trin:['Skær kalkunen i tern, og brun den.', 'Steg svampe og løg.', 'Hæld fløde, bouillon og estragon ved, og simr 15 min.', 'Servér med ris.']},
{id:'n24-ky6-lammekoteletter',kat:'Kød & fars',navn:'Lammekoteletter med rosmarin og bønner',foto:'',tid:25,portioner:4,tags:[],
 ing:['8 lammekoteletter', '2 fed hvidløg', 'rosmarin', '2 spsk olivenolie', '400 g grønne bønner', '800 g nye kartofler'],
 trin:['Gnid koteletterne med hvidløg, rosmarin og olie.', 'Steg dem 3 min. på hver side.', 'Kog bønner og kartofler.', 'Servér sammen.']},
{id:'n24-ky6-oksegryde',kat:'Kød & fars',navn:'Oksegryde med rødvin og rodfrugter',foto:'',tid:150,portioner:4,tags:[],
 ing:['800 g oksebov i tern', '2 løg', '3 gulerødder', '2 persillerødder', '3 dl rødvin', '4 dl bouillon', '2 spsk tomatpuré', '2 laurbærblade', 'timian', 'kartoffelmos'],
 trin:['Brun kødet.', 'Tilsæt løg, rodfrugter og puré.', 'Hæld vin og bouillon ved, og kom krydderurter i.', 'Simr under låg i 2 timer, og servér med kartoffelmos.']},
{id:'n24-ky6-krebinetter',kat:'Kød & fars',navn:'Krebinetter med stuvede ærter og gulerødder',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g hakket svinekød', '1 æg', '1 dl rasp', '30 g smør', '300 g ærter', '300 g gulerødder', '3 spsk mel', '4 dl mælk', '1 kg kartofler'],
 trin:['Form 4 flade bøffer, og vend dem i æg og rasp.', 'Steg dem gyldne i smør.', 'Kog ærter og gulerødder, og vend dem i en hvid sovs.', 'Servér med kartofler.']},
{id:'n24-gr6-groentsagslasagne',kat:'Grønt & vegetar',navn:'Grøntsagslasagne med linser',foto:'',tid:75,portioner:4,tags:['vegetar'],
 ing:['1 squash', '1 aubergine', '1 løg', '150 g røde linser', '2 dåser hakkede tomater', '12 lasagneplader', '30 g smør', '3 spsk mel', '5 dl mælk', '100 g revet ost'],
 trin:['Svits grøntsagerne, tilsæt linser, tomat og 2 dl vand, og kog 15 min.', 'Lav en hvid sovs.', 'Læg plader, grønt og sovs i lag, og drys ost på.', 'Bag ved 200 grader i 40 min.']},
{id:'n24-gr6-falafel',kat:'Grønt & vegetar',navn:'Falafel med hummus og salat',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['2 dåser kikærter', '1 løg', '2 fed hvidløg', 'persille', 'koriander', '2 tsk spidskommen', '3 spsk mel', 'olie', 'hummus', 'pitabrød', 'salat'],
 trin:['Blend kikærter, løg, hvidløg, urter og spidskommen groft.', 'Rør melet i, og form små kugler.', 'Steg dem sprøde, eller bag dem ved 220 grader i 20 min.', 'Servér i pita med hummus og salat.']},
{id:'n24-gr6-svampe-stroganoff',kat:'Grønt & vegetar',navn:'Svampe-stroganoff',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['500 g svampe', '1 løg', '2 fed hvidløg', '2 tsk paprika', '2 dl creme fraiche', '1 spsk sennep', '300 g ris', 'persille'],
 trin:['Steg svampene gyldne.', 'Tilsæt løg, hvidløg og paprika.', 'Rør creme fraiche og sennep i.', 'Servér med ris og persille.']},
{id:'n24-gr6-blomkaal-ovn',kat:'Grønt & vegetar',navn:'Ovnbagt blomkål med tahin og granatæble',foto:'',tid:40,portioner:4,tags:['vegetar', 'let'],
 ing:['1 blomkål', '3 spsk olivenolie', '1 tsk spidskommen', '3 spsk tahin', '1 citron', '1 granatæble', 'persille'],
 trin:['Skær blomkålen i skiver, og vend den i olie og spidskommen.', 'Bag ved 220 grader i 25 min.', 'Rør tahin med citron og vand til en dressing.', 'Dryp dressingen over, og drys granatæble og persille på.']},
{id:'n24-gr6-sod-kartoffel',kat:'Grønt & vegetar',navn:'Fyldte søde kartofler med bønner og feta',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['4 søde kartofler', '1 dåse sorte bønner', '1 rødløg', '1 avocado', '100 g feta', '1 lime', 'koriander'],
 trin:['Bag kartoflerne ved 200 grader i 45 min.', 'Rør bønner, løg og lime.', 'Flæk kartoflerne, og fyld dem med bønner, avocado og feta.', 'Drys koriander over.']},
{id:'n24-gr6-shakshuka-feta',kat:'Grønt & vegetar',navn:'Grøn shakshuka med spinat og feta',foto:'',tid:25,portioner:4,tags:['vegetar', 'let'],
 ing:['1 løg', '2 fed hvidløg', '300 g spinat', '1 squash', '1 tsk spidskommen', '4 æg', '100 g feta', 'brød'],
 trin:['Svits løg, hvidløg og squash.', 'Kom spinat og spidskommen i, til spinaten falder sammen.', 'Lav fordybninger, og slå æggene i.', 'Læg låg på i 6 min., og drys feta over.']},
{id:'n24-su6-tomatsuppe',kat:'Supper',navn:'Cremet tomatsuppe med basilikum',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['2 dåser hakkede tomater', '1 løg', '2 fed hvidløg', '5 dl bouillon', '1 dl fløde', 'basilikum', 'brød'],
 trin:['Svits løg og hvidløg.', 'Tilsæt tomat og bouillon, og kog 15 min.', 'Blend suppen, og rør fløden i.', 'Pynt med basilikum, og servér med brød.']},
{id:'n24-su6-gulerodssuppe',kat:'Supper',navn:'Gulerodssuppe med ingefær og kokos',foto:'',tid:35,portioner:4,tags:['vegetar', 'let'],
 ing:['800 g gulerødder', '1 løg', '1 stk ingefær', '1 dåse kokosmælk', '8 dl bouillon', '1 lime', 'koriander'],
 trin:['Svits løg og ingefær.', 'Tilsæt gulerødder og bouillon, og kog 20 min.', 'Blend med kokosmælk.', 'Smag til med lime, og drys koriander over.']},
{id:'n24-su6-hoenseksuppe',kat:'Supper',navn:'Hønsekødsuppe med boller',foto:'',tid:150,portioner:4,tags:[],
 ing:['1 høne eller 1 kg kyllingestykker', '2 gulerødder', '1 porre', '1 selleri', '2 l vand', 'melboller', 'kødboller', 'persille'],
 trin:['Kog hønen med grøntsager i vandet i 2 timer.', 'Si suppen, og pil kødet.', 'Kog melboller og kødboller i suppen.', 'Kom kød og grøntsager i, og drys persille over.']},
{id:'n24-su6-groen-aertesuppe',kat:'Supper',navn:'Grøn ærtesuppe med bacon',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['600 g frosne ærter', '1 løg', '8 dl bouillon', '1 dl fløde', '100 g bacon', 'mynte'],
 trin:['Svits løget.', 'Kog ærterne i bouillonen i 5 min., og blend med fløden.', 'Steg baconen sprød.', 'Kom bacon og mynte på suppen.']},
{id:'n24-su6-minestrone',kat:'Supper',navn:'Minestrone med pasta og bønner',foto:'',tid:45,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 løg', '2 gulerødder', '2 stænger selleri', '1 squash', '1 dåse hakkede tomater', '1 dåse hvide bønner', '1,2 l bouillon', '100 g små pasta', 'parmesan'],
 trin:['Svits grøntsagerne.', 'Tilsæt tomat og bouillon, og kog 15 min.', 'Kom pasta og bønner i, og kog 10 min.', 'Servér med parmesan.']},
{id:'n24-sl6-kyllingesalat',kat:'Slankemad',navn:'Stor kyllingesalat med bulgur',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['400 g kyllingebryst', '150 g bulgur', '1 agurk', '250 g cherrytomater', '1 rødløg', 'persille', 'mynte', '1 citron', '2 spsk olivenolie'],
 trin:['Kog bulguren.', 'Steg kyllingen, og skær den i skiver.', 'Hak grøntsager og urter.', 'Vend det hele med citron og olie.']},
{id:'n24-sl6-torsk-groent',kat:'Slankemad',navn:'Dampet torsk med grønne grøntsager',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['600 g torsk', '1 broccoli', '200 g sukkerærter', '1 squash', '1 citron', 'dild'],
 trin:['Læg fisken på et lag grøntsager i en gryde med lidt vand.', 'Damp under låg i 10 min.', 'Pres citron over, og drys dild på.']},
{id:'n24-sl6-squashnudler',kat:'Slankemad',navn:'Squashnudler med kalkunkødsovs',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['3 squash', '400 g hakket kalkun', '1 løg', '1 dåse hakkede tomater', '1 tsk oregano', '30 g parmesan'],
 trin:['Skær squashen i tynde strimler.', 'Brun kalkun og løg, tilsæt tomat og oregano, og simr 15 min.', 'Vend squashnudlerne kort på en varm pande.', 'Servér med kødsovsen og parmesan.']},
{id:'n24-sl6-hytteost-omelet',kat:'Slankemad',navn:'Omelet med hytteost og spinat',foto:'',tid:15,portioner:4,tags:['let', 'hurtig'],
 ing:['6 æg', '150 g hytteost', '100 g spinat', '10 cherrytomater', 'purløg'],
 trin:['Pisk æggene.', 'Steg spinaten kort, og hæld æggene over.', 'Kom hytteost og tomater på, og læg låg på i 4 min.', 'Drys purløg over.']},
{id:'n24-sl6-buddha-bowl',kat:'Slankemad',navn:'Grøn skål med quinoa og kikærter',foto:'',tid:35,portioner:4,tags:['vegetar', 'let'],
 ing:['150 g quinoa', '1 dåse kikærter', '1 sød kartoffel', '100 g spinat', '1 avocado', '1 gulerod', '3 spsk tahin', '1 citron'],
 trin:['Kog quinoaen.', 'Bag sød kartoffel og kikærter ved 220 grader i 20 min.', 'Fordel quinoa, grønt og det bagte i skåle.', 'Dryp med tahin rørt med citron.']},
{id:'n24-ba6-boller',kat:'Bagning & kager',navn:'Grove morgenboller',foto:'',tid:120,portioner:4,tags:['vegetar'],
 ing:['25 g gær', '5 dl lunkent vand', '2 tsk salt', '200 g grahamsmel', '100 g havregryn', '400 g hvedemel'],
 trin:['Rør gær ud i vandet, og tilsæt salt, grahamsmel og havregryn.', 'Ælt hvedemelet i, og lad dejen hæve 1 time.', 'Form 16 boller, og lad dem efterhæve 20 min.', 'Bag ved 225 grader i 15 min.']},
{id:'n24-ba6-banankage',kat:'Bagning & kager',navn:'Banankage med chokolade',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['3 modne bananer', '2 æg', '150 g sukker', '100 g smør', '250 g hvedemel', '2 tsk bagepulver', '100 g chokolade'],
 trin:['Mos bananerne, og rør æg, sukker og smeltet smør i.', 'Rør mel, bagepulver og hakket chokolade i.', 'Hæld dejen i en form.', 'Bag ved 175 grader i 50 min.']},
{id:'n24-ba6-rugbrod',kat:'Bagning & kager',navn:'Hjemmebagt rugbrød (uden surdej)',foto:'',tid:180,portioner:4,tags:['vegetar', 'billig'],
 ing:['6 dl kærnemælk', '1 spsk sirup', '2 tsk salt', '2 tsk natron', '500 g rugmel', '100 g hvedemel', '150 g hørfrø og solsikkekerner'],
 trin:['Rør alt sammen til en tyk dej.', 'Hæld den i en smurt rugbrødsform.', 'Lad den stå 1 time.', 'Bag ved 175 grader i 1 time og 45 min.']},
{id:'n24-ba6-kanelsnegle',kat:'Bagning & kager',navn:'Kanelsnegle med glasur',foto:'',tid:120,portioner:4,tags:['vegetar'],
 ing:['50 g gær', '2,5 dl lunken mælk', '100 g smør', '1 æg', '50 g sukker', '500 g hvedemel', 'fyld: 150 g smør, 100 g brun farin, 2 spsk kanel', 'flormelis'],
 trin:['Ælt dejen, og lad den hæve 45 min.', 'Rul den ud, smør fyldet på, og rul sammen.', 'Skær skiver, og lad dem efterhæve 20 min.', 'Bag ved 200 grader i 15 min., og kom glasur på.']},
{id:'n24-ub6-burger',kat:'Unges favoritter',navn:'Hjemmelavede burgere',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '4 burgerboller', '4 skiver ost', 'salat', '2 tomater', '1 rødløg', 'dressing', 'pommes frites'],
 trin:['Form 4 bøffer, og steg dem 4 min. på hver side.', 'Læg osten på til sidst.', 'Rist bollerne.', 'Byg burgerne med salat, tomat, løg og dressing.']},
{id:'n24-ub6-quesadillas',kat:'Unges favoritter',navn:'Quesadillas med kylling og ost',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['8 tortillas', '300 g kogt kylling', '1 dåse majs', '200 g revet ost', 'salsa', 'creme fraiche'],
 trin:['Fordel kylling, majs og ost på 4 tortillas.', 'Læg de andre ovenpå.', 'Steg dem på panden, til osten smelter.', 'Skær i trekanter, og servér med salsa.']},
{id:'n24-ae6-aeggekage',kat:'Æg & hurtigt',navn:'Æggekage med bacon og purløg',foto:'',tid:25,portioner:4,tags:[],
 ing:['8 æg', '2 dl mælk', '2 spsk mel', '200 g bacon', '4 tomater', 'purløg', 'rugbrød'],
 trin:['Steg baconen sprød.', 'Pisk æg, mælk og mel, og hæld det på en pande.', 'Steg ved svag varme under låg, til den er stivnet.', 'Kom bacon, tomat og purløg på.']},
{id:'n24-ae6-french-toast',kat:'Æg & hurtigt',navn:'Arme riddere med bær',foto:'',tid:15,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['8 skiver brød', '3 æg', '2 dl mælk', '1 tsk kanel', '1 spsk sukker', 'smør', 'bær', 'sirup'],
 trin:['Pisk æg, mælk, kanel og sukker.', 'Dyp brødet.', 'Steg det gyldent i smør.', 'Servér med bær og sirup.']},
{id:'n24-ri6-risengrod',kat:'Ris, korn & grød',navn:'Risengrød i ovn',foto:'',tid:120,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g grødris', '1 l mælk', '1 dl vand', '½ tsk salt', 'smør', 'kanelsukker'],
 trin:['Kog ris og vand i 2 min.', 'Hæld mælken i, og kog op.', 'Sæt gryden med låg i ovnen ved 150 grader i 1½ time.', 'Servér med smør og kanelsukker.']}
]);
Object.assign(CA_PRIS,{"n24-fi6-torsk-sennepssovs": 48.0, "n24-fi6-laks-pesto": 44.0, "n24-fi6-makrel-rugbrod": 12.0, "n24-fi6-rejer-avocado": 30.0, "n24-ky6-kylling-ovn-citron": 28.0, "n24-ky6-kyllingepande": 32.0, "n24-ky6-kyllingespyd": 30.0, "n24-ky6-svinekam": 40.0, "n24-ky6-kalkun-gryde": 36.0, "n24-ky6-lammekoteletter": 60.0, "n24-ky6-oksegryde": 46.0, "n24-ky6-krebinetter": 26.0, "n24-gr6-groentsagslasagne": 24.0, "n24-gr6-falafel": 18.0, "n24-gr6-svampe-stroganoff": 22.0, "n24-gr6-blomkaal-ovn": 18.0, "n24-gr6-sod-kartoffel": 18.0, "n24-gr6-shakshuka-feta": 16.0, "n24-su6-tomatsuppe": 12.0, "n24-su6-gulerodssuppe": 12.0, "n24-su6-hoenseksuppe": 30.0, "n24-su6-groen-aertesuppe": 16.0, "n24-su6-minestrone": 14.0, "n24-sl6-kyllingesalat": 28.0, "n24-sl6-torsk-groent": 42.0, "n24-sl6-squashnudler": 26.0, "n24-sl6-hytteost-omelet": 12.0, "n24-sl6-buddha-bowl": 22.0, "n24-ba6-boller": 10.0, "n24-ba6-banankage": 16.0, "n24-ba6-rugbrod": 14.0, "n24-ba6-kanelsnegle": 16.0, "n24-ub6-burger": 32.0, "n24-ub6-quesadillas": 20.0, "n24-ae6-aeggekage": 14.0, "n24-ae6-french-toast": 10.0, "n24-ri6-risengrod": 10.0});
// Version 65
STD_OPSKRIFTER.push(...[
{id:'n24-sl7-kylling-wok-groent',kat:'Slankemad',navn:'Kyllingewok med masser af grønt (uden ris)',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g kyllingebryst', '1 broccoli', '1 peberfrugt', '200 g sukkerærter', '100 g bønnespirer', '2 spsk sojasovs', '1 stk ingefær', '1 fed hvidløg'],
 trin:['Skær kyllingen i strimler, og steg den.', 'Tilsæt ingefær, hvidløg og grøntsagerne.', 'Steg 4 min., så grøntsagerne er sprøde.', 'Smag til med soja.']},
{id:'n24-sl7-blomkaalsris',kat:'Slankemad',navn:'Blomkålsris med rejer og ærter',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['1 blomkål', '250 g rejer', '150 g ærter', '2 æg', '3 forårsløg', '2 spsk sojasovs'],
 trin:['Riv blomkålen groft, så den ligner ris.', 'Steg den 5 min. på panden.', 'Rør æggene i, og tilsæt rejer og ærter.', 'Smag til med soja, og drys forårsløg over.']},
{id:'n24-sl7-laks-asparges',kat:'Slankemad',navn:'Ovnbagt laks med asparges og citron',foto:'',tid:25,portioner:4,tags:['let', 'hurtig'],
 ing:['500 g laks', '400 g grønne asparges', '1 citron', '1 spsk olivenolie', 'dild'],
 trin:['Læg laks og asparges i et fad.', 'Dryp med olie og citron.', 'Bag ved 200 grader i 15 min.', 'Drys dild over.']},
{id:'n24-sl7-kalkunburger',kat:'Slankemad',navn:'Kalkunburger i salatblade',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['500 g hakket kalkun', '1 rødløg', '1 æg', '1 tsk paprika', '1 hjertesalat', '2 tomater', '½ agurk', '1 dl græsk yoghurt 2 %'],
 trin:['Rør kalkun, hakket løg, æg og paprika.', 'Form 4 bøffer, og steg dem 5 min. på hver side.', 'Brug store salatblade som bolle.', 'Kom tomat, agurk og yoghurt på.']},
{id:'n24-sl7-groentsagssuppe',kat:'Slankemad',navn:'Stor grøntsagssuppe (fylder meget, få kalorier)',foto:'',tid:40,portioner:4,tags:['vegetar', 'let', 'billig'],
 ing:['1 løg', '3 gulerødder', '2 stænger selleri', '¼ hvidkål', '1 squash', '1 dåse hakkede tomater', '1,5 l bouillon', 'persille'],
 trin:['Skær alle grøntsager i tern.', 'Svits løget i lidt bouillon.', 'Kom det hele i, og kog 25 min.', 'Drys persille over.']},
{id:'n24-sl7-kyllingesuppe-let',kat:'Slankemad',navn:'Let kyllingesuppe med ingefær og grønt',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['400 g kyllingebryst', '1,5 l hønsebouillon', '1 stk ingefær', '2 gulerødder', '1 porre', '150 g spinat', '1 lime'],
 trin:['Kog bouillon med ingefær.', 'Kom kylling og grøntsager i, og kog 12 min.', 'Tag kyllingen op, pil den, og kom den tilbage med spinaten.', 'Smag til med lime.']},
{id:'n24-sl7-torsk-tomat',kat:'Slankemad',navn:'Torsk i tomat og oliven i fad',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['600 g torsk', '1 dåse hakkede tomater', '50 g oliven', '1 løg', '1 fed hvidløg', '1 tsk oregano', '1 squash'],
 trin:['Kom tomat, løg, hvidløg, oliven og oregano i et fad.', 'Læg fisk og squash i skiver ovenpå.', 'Bag ved 200 grader i 20 min.']},
{id:'n24-sl7-aeggemuffins',kat:'Slankemad',navn:'Æggemuffins med grønt',foto:'',tid:25,portioner:4,tags:['vegetar', 'let'],
 ing:['8 æg', '1 peberfrugt', '100 g spinat', '4 forårsløg', '50 g fetaost'],
 trin:['Hak grøntsagerne, og fordel dem i 12 muffinforme.', 'Pisk æggene, og hæld dem over.', 'Drys feta på.', 'Bag ved 180 grader i 18 min.']},
{id:'n24-sl7-chili-kalkun',kat:'Slankemad',navn:'Let chili con carne med kalkun',foto:'',tid:40,portioner:4,tags:['let'],
 ing:['500 g hakket kalkun', '1 løg', '1 peberfrugt', '2 dåser hakkede tomater', '1 dåse kidneybønner', '2 tsk spidskommen', '1 tsk chili', '1 dl græsk yoghurt 2 %'],
 trin:['Brun kalkun, løg og peberfrugt.', 'Tilsæt krydderier, tomat og bønner.', 'Simr 25 min.', 'Servér med en klat yoghurt, gerne uden ris.']},
{id:'n24-sl7-squashlasagne',kat:'Slankemad',navn:'Lasagne med squash i stedet for plader',foto:'',tid:60,portioner:4,tags:['let'],
 ing:['3 squash', '500 g hakket oksekød 5 %', '1 løg', '2 dåser hakkede tomater', '250 g hytteost', '1 æg', '50 g revet ost'],
 trin:['Skær squashen i tynde skiver på langs.', 'Brun kød og løg med tomat, og simr 15 min.', 'Rør hytteost og æg.', 'Læg squash, kødsovs og hytteost i lag, drys ost på, og bag ved 200 grader i 30 min.']},
{id:'n24-sl7-rejesalat-mango',kat:'Slankemad',navn:'Rejesalat med mango og lime',foto:'',tid:15,portioner:4,tags:['let', 'hurtig'],
 ing:['300 g rejer', '1 mango', '1 avocado', '1 agurk', '1 rødløg', 'koriander', '2 limefrugter'],
 trin:['Skær mango, avocado og agurk i tern.', 'Vend det med rejer og løg.', 'Pres lime over, og drys koriander på.']},
{id:'n24-sl7-kylling-tikka-let',kat:'Slankemad',navn:'Let kylling tikka med blomkålsris',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['500 g kyllingebryst', '2 dl græsk yoghurt 2 %', '2 tsk garam masala', '1 dåse hakkede tomater', '1 løg', '1 blomkål', 'koriander'],
 trin:['Mariner kyllingen i halvdelen af yoghurten og krydderiet.', 'Steg kyllingen, og tilsæt løg og tomat. Simr 10 min.', 'Riv blomkålen, og steg den som ris.', 'Rør resten af yoghurten i sovsen, og drys koriander over.']},
{id:'n24-sl7-hytteost-salat',kat:'Slankemad',navn:'Hytteostsalat med radiser og agurk',foto:'',tid:10,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['500 g hytteost', '1 agurk', '1 bundt radiser', 'purløg', '4 skiver knækbrød'],
 trin:['Skær agurk og radiser i tern.', 'Vend dem i hytteosten med purløg.', 'Servér med knækbrød.']},
{id:'n24-sl7-kalkun-groentsager',kat:'Slankemad',navn:'Kalkunbryst med ovnbagte rodfrugter',foto:'',tid:50,portioner:4,tags:['let'],
 ing:['600 g kalkunbryst', '3 gulerødder', '2 pastinakker', '1 rødbede', '1 rødløg', '1 spsk olivenolie', 'timian'],
 trin:['Skær rodfrugterne i stykker, og vend dem i olie og timian.', 'Bag dem ved 200 grader i 20 min.', 'Læg kalkunen ovenpå, og bag 25 min. mere.', 'Lad kødet hvile 5 min. før det skæres.']},
{id:'n24-sl7-spinatsuppe',kat:'Slankemad',navn:'Grøn spinatsuppe med æg',foto:'',tid:25,portioner:4,tags:['vegetar', 'let'],
 ing:['400 g spinat', '1 løg', '2 kartofler', '1 l bouillon', '4 kogte æg', 'muskat'],
 trin:['Kog løg og kartofler i bouillonen i 15 min.', 'Kom spinaten i, og blend.', 'Smag til med muskat.', 'Servér med et halvt æg.']},
{id:'n24-sl7-fisk-papillote',kat:'Slankemad',navn:'Fisk i bagepapir med grøntsager',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['4 stykker hvid fisk', '2 gulerødder', '1 porre', '1 squash', '1 citron', 'dild'],
 trin:['Skær grøntsagerne i tynde strimler.', 'Læg grønt og fisk på bagepapir, og kom citron og dild på.', 'Fold papiret til lukkede pakker.', 'Bag ved 200 grader i 18 min.']},
{id:'n24-sl7-linsesalat',kat:'Slankemad',navn:'Linsesalat med feta og rødbeder',foto:'',tid:25,portioner:4,tags:['vegetar', 'let'],
 ing:['200 g grønne linser', '2 kogte rødbeder', '100 g feta', '100 g rucola', '1 rødløg', '2 spsk eddike', '1 spsk olivenolie'],
 trin:['Kog linserne i 20 min.', 'Skær rødbeder og løg.', 'Vend det hele med rucola, eddike og olie.', 'Smuldr feta over.']},
{id:'n24-sl7-kyllingewraps',kat:'Slankemad',navn:'Kyllingewraps i salat med yoghurtdressing',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g kyllingebryst', '1 hjertesalat', '1 gulerod', '½ agurk', '1 dl græsk yoghurt 2 %', '1 fed hvidløg', '1 tsk karry'],
 trin:['Steg kyllingen, og skær den i strimler.', 'Skær grøntsagerne i strimler.', 'Rør yoghurt, hvidløg og karry.', 'Rul kylling og grønt ind i salatblade med dressing.']},
{id:'n24-sl7-oksebof-salat',kat:'Slankemad',navn:'Mager oksebøf med stor salat',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['4 mager oksebøffer (tyksteg)', '200 g blandet salat', '250 g cherrytomater', '1 agurk', '1 rødløg', '2 spsk balsamico'],
 trin:['Steg bøfferne 3 min. på hver side, og lad dem hvile.', 'Bland salaten.', 'Skær kødet i skiver, og læg det på salaten.', 'Dryp med balsamico.']},
{id:'n24-sl7-proteinpandekager',kat:'Slankemad',navn:'Proteinpandekager med banan',foto:'',tid:15,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['2 bananer', '4 æg', '4 spsk havregryn', '1 tsk kanel', 'bær'],
 trin:['Mos bananerne, og rør æg, havregryn og kanel i.', 'Steg små pandekager på en slip-let-pande.', 'Servér med bær.']},
{id:'n24-sl7-kaalsalat-kylling',kat:'Slankemad',navn:'Asiatisk kålsalat med kylling',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g kyllingebryst', '¼ spidskål', '2 gulerødder', '4 forårsløg', 'koriander', '2 spsk sojasovs', '1 lime', '1 tsk sesamolie', '2 spsk sesamfrø'],
 trin:['Steg kyllingen, og skær den i strimler.', 'Snit kål, gulerod og forårsløg fint.', 'Rør soja, lime og sesamolie.', 'Vend det hele sammen, og drys sesam over.']},
{id:'n24-sl7-svampesuppe',kat:'Slankemad',navn:'Let svampesuppe uden fløde',foto:'',tid:30,portioner:4,tags:['vegetar', 'let'],
 ing:['500 g champignon', '1 løg', '2 fed hvidløg', '1 l bouillon', 'timian', '2 spsk skyr'],
 trin:['Svits løg og hvidløg i lidt bouillon.', 'Tilsæt svampe og timian, og kog 15 min.', 'Blend suppen.', 'Rør skyr i, så den bliver cremet.']},
{id:'n24-sl7-sej-bulgur',kat:'Slankemad',navn:'Sej med bulgursalat og citron',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['600 g sej', '150 g bulgur', '1 agurk', '250 g cherrytomater', 'persille', 'mynte', '1 citron'],
 trin:['Kog bulguren.', 'Steg eller bag sejen.', 'Vend bulgur med grønt, urter og citron.', 'Læg fisken ovenpå.']},
{id:'n24-sl7-zoodles-pesto',kat:'Slankemad',navn:'Squashspaghetti med pesto og kylling',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['3 squash', '300 g kyllingebryst', '3 spsk pesto', '250 g cherrytomater', '20 g parmesan'],
 trin:['Skær squashen i spaghettistrimler.', 'Steg kyllingen i strimler.', 'Vend squash, tomater og pesto kort på panden.', 'Kom kylling og parmesan på.']},
{id:'n24-sl7-chiagrod',kat:'Slankemad',navn:'Chiagrød med bær (morgenmad)',foto:'',tid:5,portioner:4,tags:['vegetar', 'let'],
 ing:['4 spsk chiafrø', '3 dl mælk eller havredrik', '200 g bær', '1 tsk vanilje'],
 trin:['Rør chiafrø, mælk og vanilje.', 'Stil det i køleskabet natten over.', 'Kom bær på om morgenen.']},
{id:'n24-sl7-kylling-paprika-gryde',kat:'Slankemad',navn:'Let kyllingegryde med paprika og peberfrugt',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['500 g kyllingebryst', '2 peberfrugter', '1 løg', '1 dåse hakkede tomater', '2 tsk paprika', '2 dl bouillon', '1 dl skyr'],
 trin:['Brun kyllingen i tern.', 'Tilsæt løg, peberfrugt og paprika.', 'Hæld tomat og bouillon ved, og simr 20 min.', 'Rør skyr i til sidst.']}
]);
Object.assign(CA_PRIS,{"n24-sl7-kylling-wok-groent": 28.0, "n24-sl7-blomkaalsris": 30.0, "n24-sl7-laks-asparges": 50.0, "n24-sl7-kalkunburger": 26.0, "n24-sl7-groentsagssuppe": 12.0, "n24-sl7-kyllingesuppe-let": 22.0, "n24-sl7-torsk-tomat": 40.0, "n24-sl7-aeggemuffins": 12.0, "n24-sl7-chili-kalkun": 24.0, "n24-sl7-squashlasagne": 28.0, "n24-sl7-rejesalat-mango": 32.0, "n24-sl7-kylling-tikka-let": 28.0, "n24-sl7-hytteost-salat": 10.0, "n24-sl7-kalkun-groentsager": 34.0, "n24-sl7-spinatsuppe": 12.0, "n24-sl7-fisk-papillote": 40.0, "n24-sl7-linsesalat": 18.0, "n24-sl7-kyllingewraps": 24.0, "n24-sl7-oksebof-salat": 40.0, "n24-sl7-proteinpandekager": 10.0, "n24-sl7-kaalsalat-kylling": 24.0, "n24-sl7-svampesuppe": 14.0, "n24-sl7-sej-bulgur": 30.0, "n24-sl7-zoodles-pesto": 26.0, "n24-sl7-chiagrod": 10.0, "n24-sl7-kylling-paprika-gryde": 26.0});
// Version 66
STD_OPSKRIFTER.push(...[
{id:'n24-sl8-kylling-citron-groent',kat:'Slankemad',navn:'Citronkylling med broccoli og bønner i ét fad',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['500 g kyllingebryst', '1 broccoli', '300 g grønne bønner', '1 citron', '2 fed hvidløg', '1 spsk olivenolie', 'timian'],
 trin:['Læg kylling og grøntsager i et fad.', 'Dryp med olie, citron, hvidløg og timian.', 'Bag ved 200 grader i 25 min.']},
{id:'n24-sl8-torsk-pure',kat:'Slankemad',navn:'Torsk med blomkålsmos',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['600 g torsk', '1 blomkål', '1 dl mælk', '1 spsk smør', '1 citron', 'persille', '200 g ærter'],
 trin:['Kog blomkålen mør, og blend den med mælk og smør.', 'Steg eller damp torsken.', 'Kog ærterne.', 'Servér med citron og persille.']},
{id:'n24-sl8-kalkun-kebab',kat:'Slankemad',navn:'Kalkunspyd med agurk-yoghurt',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['500 g kalkunbryst', '1 rødløg', '1 peberfrugt', '1 tsk spidskommen', '1 citron', '2 dl græsk yoghurt 2 %', '½ agurk', 'mynte'],
 trin:['Skær kalkun og grønt i stykker, og vend det i spidskommen og citron.', 'Sæt det på spyd, og steg eller grill det 12 min.', 'Riv agurken, og rør den i yoghurt med mynte.']},
{id:'n24-sl8-laks-salat',kat:'Slankemad',navn:'Laksesalat med spinat og æble',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g laks', '150 g babyspinat', '1 æble', '1 agurk', '1 citron', '1 spsk olivenolie', '2 spsk græskarkerner'],
 trin:['Steg laksen, og pil den i stykker.', 'Skær æble og agurk i tynde skiver.', 'Vend det med spinat, citron og olie.', 'Drys græskarkerner over.']},
{id:'n24-sl8-kyllinge-fajita-bowl',kat:'Slankemad',navn:'Fajita-skål uden tortilla',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['500 g kyllingebryst', '2 peberfrugter', '1 løg', '2 tsk fajitakrydderi', '1 hjertesalat', '1 avocado', 'salsa', '1 dl skyr'],
 trin:['Steg kylling, peberfrugt og løg med krydderiet.', 'Snit salaten.', 'Fordel salat, kylling og grønt i skåle.', 'Kom avocado, salsa og skyr på.']},
{id:'n24-sl8-rejer-squash',kat:'Slankemad',navn:'Hvidløgsrejer med squashnudler',foto:'',tid:15,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g rejer', '3 squash', '3 fed hvidløg', '1 chili', '1 citron', 'persille'],
 trin:['Skær squashen i nudler.', 'Steg hvidløg, chili og rejer i 2 min.', 'Vend squashnudlerne i, og varm dem kort.', 'Pres citron over, og drys persille på.']},
{id:'n24-sl8-hvidkaalssuppe',kat:'Slankemad',navn:'Hvidkålssuppe med tomat',foto:'',tid:35,portioner:4,tags:['vegetar', 'let', 'billig'],
 ing:['½ hvidkål', '1 løg', '2 gulerødder', '2 stænger selleri', '1 dåse hakkede tomater', '1,5 l bouillon', '1 tsk paprika'],
 trin:['Snit kål og grøntsager.', 'Kog det hele i bouillon med tomat og paprika i 25 min.', 'Smag til med salt og peber.']},
{id:'n24-sl8-aeg-avocado',kat:'Slankemad',navn:'Æg og avocado på knækbrød',foto:'',tid:10,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['4 æg', '1 avocado', '4 knækbrød', '10 cherrytomater', 'chiliflager'],
 trin:['Kog æggene i 7 min.', 'Mos avocadoen på knækbrødet.', 'Kom skiver af æg og tomat på.', 'Drys chili over.']},
{id:'n24-sl8-kylling-curry-let',kat:'Slankemad',navn:'Let kyllingekarry med squash',foto:'',tid:30,portioner:4,tags:['let'],
 ing:['500 g kyllingebryst', '1 løg', '2 squash', '2 tsk karry', '1 dåse hakkede tomater', '2 dl let kokosmælk', 'koriander'],
 trin:['Brun kyllingen med løg og karry.', 'Tilsæt squash, tomat og kokosmælk.', 'Simr 15 min.', 'Drys koriander over.']},
{id:'n24-sl8-ovnbagte-groentsager',kat:'Slankemad',navn:'Ovnbagte grøntsager med hytteost',foto:'',tid:40,portioner:4,tags:['vegetar', 'let'],
 ing:['1 aubergine', '1 squash', '2 peberfrugter', '1 rødløg', '250 g cherrytomater', '1 spsk olivenolie', '250 g hytteost', 'basilikum'],
 trin:['Skær grøntsagerne i stykker, og vend dem i olie.', 'Bag ved 220 grader i 30 min.', 'Servér med hytteost og basilikum.']},
{id:'n24-sl8-kylling-spinat-fyldt',kat:'Slankemad',navn:'Kyllingebryst fyldt med spinat og feta',foto:'',tid:40,portioner:4,tags:['let'],
 ing:['4 kyllingebryst', '100 g spinat', '75 g feta', '1 fed hvidløg', '400 g grønne bønner'],
 trin:['Skær en lomme i kyllingebrysterne.', 'Fyld dem med spinat, feta og hvidløg.', 'Bag ved 200 grader i 25 min.', 'Servér med dampede bønner.']},
{id:'n24-sl8-misosuppe-groent',kat:'Slankemad',navn:'Misosuppe med grønt og tofu',foto:'',tid:15,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['1 l vand', '3 spsk misopasta', '200 g tofu', '100 g svampe', '1 pak choi', '2 forårsløg'],
 trin:['Varm vandet uden at koge.', 'Rør misoen ud.', 'Kom tofu, svampe og pak choi i, og varm 3 min.', 'Drys forårsløg over.']},
{id:'n24-sl8-laks-ovn-groent',kat:'Slankemad',navn:'Laks og rodfrugter på bradepande',foto:'',tid:40,portioner:4,tags:['let'],
 ing:['500 g laks', '2 gulerødder', '1 rødbede', '1 pastinak', '1 rødløg', '1 spsk olivenolie', 'dild'],
 trin:['Skær rodfrugterne i stykker, og bag dem ved 200 grader i 20 min.', 'Læg laksen ovenpå.', 'Bag 15 min. mere.', 'Drys dild over.']},
{id:'n24-sl8-hakkebof-groent',kat:'Slankemad',navn:'Mager hakkebøf med stegte svampe og salat',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['500 g hakket oksekød 5 %', '250 g champignon', '1 løg', 'salat', 'tomat', 'agurk'],
 trin:['Form 4 bøffer, og steg dem.', 'Steg svampe og løg.', 'Servér med en stor salat i stedet for kartofler.']},
{id:'n24-sl8-kyllingefrikadeller',kat:'Slankemad',navn:'Kyllingefrikadeller med agurkesalat',foto:'',tid:35,portioner:4,tags:['let'],
 ing:['500 g hakket kylling', '1 løg', '1 æg', '3 spsk havregryn', '1 agurk', '2 spsk eddike', 'dild'],
 trin:['Rør farsen af kylling, løg, æg og havregryn.', 'Steg frikadellerne på en slip-let-pande.', 'Snit agurken, og vend den i eddike og dild.']},
{id:'n24-sl8-bonnesuppe',kat:'Slankemad',navn:'Tomat-bønnesuppe med grønkål',foto:'',tid:35,portioner:4,tags:['vegetar', 'let', 'billig'],
 ing:['1 løg', '2 fed hvidløg', '1 dåse hvide bønner', '1 dåse hakkede tomater', '1 l bouillon', '150 g grønkål', '1 tsk timian'],
 trin:['Svits løg og hvidløg.', 'Tilsæt bønner, tomat, bouillon og timian, og kog 15 min.', 'Kom grønkålen i, og kog 5 min.']},
{id:'n24-sl8-rejer-tomat-salat',kat:'Slankemad',navn:'Rejer med tomat, agurk og feta',foto:'',tid:10,portioner:4,tags:['let', 'hurtig'],
 ing:['300 g rejer', '4 tomater', '1 agurk', '1 rødløg', '75 g feta', 'oregano', '1 citron'],
 trin:['Skær grøntsagerne i tern.', 'Vend dem med rejer og citron.', 'Smuldr feta over, og drys oregano på.']},
{id:'n24-sl8-kylling-ratatouille',kat:'Slankemad',navn:'Kylling med ratatouille',foto:'',tid:45,portioner:4,tags:['let'],
 ing:['500 g kyllingebryst', '1 aubergine', '1 squash', '1 peberfrugt', '1 løg', '1 dåse hakkede tomater', '2 fed hvidløg', 'timian'],
 trin:['Steg grøntsagerne i tern.', 'Tilsæt tomat, hvidløg og timian, og simr 20 min.', 'Steg kyllingen, og servér den på ratatouillen.']},
{id:'n24-sl8-smoothie-groen',kat:'Slankemad',navn:'Grøn mæthedssmoothie',foto:'',tid:5,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['100 g spinat', '1 banan', '1 æble', '2 dl skyr', '2 dl vand', '½ citron'],
 trin:['Blend det hele glat.', 'Drik den med det samme.']}
]);
Object.assign(CA_PRIS,{"n24-sl8-kylling-citron-groent": 28.0, "n24-sl8-torsk-pure": 40.0, "n24-sl8-kalkun-kebab": 28.0, "n24-sl8-laks-salat": 40.0, "n24-sl8-kyllinge-fajita-bowl": 28.0, "n24-sl8-rejer-squash": 32.0, "n24-sl8-hvidkaalssuppe": 10.0, "n24-sl8-aeg-avocado": 14.0, "n24-sl8-kylling-curry-let": 24.0, "n24-sl8-ovnbagte-groentsager": 14.0, "n24-sl8-kylling-spinat-fyldt": 30.0, "n24-sl8-misosuppe-groent": 14.0, "n24-sl8-laks-ovn-groent": 44.0, "n24-sl8-hakkebof-groent": 30.0, "n24-sl8-kyllingefrikadeller": 24.0, "n24-sl8-bonnesuppe": 12.0, "n24-sl8-rejer-tomat-salat": 30.0, "n24-sl8-kylling-ratatouille": 28.0, "n24-sl8-smoothie-groen": 10.0});
// Version 67
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 68
STD_OPSKRIFTER.push(...[
{id:'n24-jul7-andesteg',kat:'Julemad',navn:'Helstegt and med æbler og svesker',foto:'',tid:210,portioner:4,tags:[],
 ing:['1 and (ca. 3 kg)', '3 æbler', '150 g svesker', '1 bundt timian', '5 dl andefond eller bouillon', '2 dl fløde', '2 spsk mel', '1 kg kartofler', '1 glas rødkål'],
 trin:['Fyld anden med æblebåde, svesker og timian, og gnid den med salt.', 'Steg den ved 160 grader i 3 timer, og øs den undervejs.', 'Si skyen, skum fedtet af, og lav sovs med fond, fløde og mel.', 'Servér med kartofler, brunede kartofler og rødkål.']},
{id:'n24-jul7-flaeskesteg-glaseret',kat:'Julemad',navn:'Flæskesteg med honning-sennepsglasur',foto:'',tid:150,portioner:4,tags:[],
 ing:['1,5 kg flæskesteg med svær', '2 spsk honning', '1 spsk grov sennep', '4 laurbærblade', '4 nelliker', '1 kg kartofler', '1 glas rødkål', '4 dl bouillon', '1 dl fløde'],
 trin:['Rids sværen, gnid med salt, og stik laurbær og nelliker i.', 'Steg ved 175 grader i 1½ time.', 'Pensl kødet (ikke sværen) med honning og sennep, og skru op til 250 grader, til sværen popper.', 'Lav sovs af skyen, og servér med kartofler og rødkål.']},
{id:'n24-jul7-hjemme-rodkaal',kat:'Julemad',navn:'Hjemmelavet rødkål',foto:'',tid:90,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 rødkål', '1 dl ribssaft', '1 dl eddike', '100 g sukker', '30 g smør', '1 kanelstang', '3 nelliker'],
 trin:['Snit rødkålen fint.', 'Smelt smørret, og vend kålen i.', 'Tilsæt saft, eddike, sukker og krydderier.', 'Simr under låg i 1½ time, og smag til.']},
{id:'n24-jul7-laks-gravad',kat:'Julemad',navn:'Gravad laks med sennepssovs',foto:'',tid:30,portioner:4,tags:[],
 ing:['800 g laks med skind', '3 spsk sukker', '3 spsk groft salt', '1 bundt dild', '1 tsk peber', '3 spsk sennep', '2 spsk sukker', '1 spsk eddike', '1 dl olie'],
 trin:['Gnid laksen med sukker, salt, peber og dild.', 'Pak den ind i film, og læg den i køleskabet i 2 døgn. Vend den hver dag.', 'Rør sennep, sukker og eddike, og pisk olien i.', 'Skær laksen tyndt, og servér med sovsen.']},
{id:'n24-jul7-kalkun',kat:'Julemad',navn:'Kalkunbryst med flødesovs og tranebær',foto:'',tid:70,portioner:4,tags:[],
 ing:['1 kg kalkunbryst', '30 g smør', '3 dl fløde', '2 dl bouillon', '1 spsk mel', '1 glas tranebærsauce', '1 kg kartofler', '1 glas rødkål'],
 trin:['Brun kalkunen i smør.', 'Steg den ved 180 grader til 70 grader i midten (ca. 45 min.).', 'Lav sovs af stegeskyen, bouillon, fløde og mel.', 'Servér med kartofler, rødkål og tranebær.']},
{id:'n24-jul7-juleand-rester',kat:'Julemad',navn:'Andesalat med appelsin og valnødder',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['300 g andekød (rester)', '150 g salat', '2 appelsiner', '50 g valnødder', '1 granatæble', '2 spsk olie', '1 spsk balsamico'],
 trin:['Pil andekødet i stykker.', 'Skær appelsinerne i både.', 'Vend salat, appelsin, nødder og granatæble.', 'Kom anden på, og dryp med olie og balsamico.']},
{id:'n24-jul7-brunkaal',kat:'Julemad',navn:'Brunkål med medister',foto:'',tid:75,portioner:4,tags:[],
 ing:['1 hvidkål', '75 g sukker', '50 g smør', '3 dl bouillon', '600 g medisterpølse', '1 kg kartofler'],
 trin:['Smelt sukkeret til karamel, og kom smørret i.', 'Vend kålen i strimler i, og brun den.', 'Hæld bouillon ved, og simr 1 time.', 'Steg medisteren, og servér med kartofler.']},
{id:'n24-jul7-ribbensteg',kat:'Julemad',navn:'Ribbensteg med sprød svær',foto:'',tid:150,portioner:4,tags:[],
 ing:['2 kg ribbensteg', '4 laurbærblade', '1 kg kartofler', '1 glas rødkål', '5 dl bouillon', '1 dl fløde', '2 spsk mel'],
 trin:['Rids sværen, og gnid med groft salt. Stik laurbær ind.', 'Steg ved 180 grader i 1½ time.', 'Skru op til 250 grader de sidste 15 min., så sværen popper.', 'Lav sovs af skyen, og servér med kartofler og rødkål.']},
{id:'n24-jul7-juleskinke',kat:'Julemad',navn:'Glaseret juleskinke',foto:'',tid:120,portioner:4,tags:[],
 ing:['2 kg kogt hamburgerryg', '3 spsk brun farin', '2 spsk sennep', '1 tsk nelliker', '1 kg kartofler', '1 glas grønlangkål'],
 trin:['Rids fedtlaget i tern.', 'Rør farin og sennep, og smør det på.', 'Bag ved 200 grader i 25 min.', 'Servér med kartofler og grønlangkål.']},
{id:'n24-julb7-honningkager',kat:'Julebag',navn:'Honningkagehjerter med glasur',foto:'',tid:90,portioner:4,tags:['vegetar'],
 ing:['125 g honning', '75 g sukker', '50 g smør', '1 æg', '2 tsk kanel', '1 tsk ingefær', '½ tsk nelliker', '1 tsk natron', '350 g hvedemel', 'flormelis'],
 trin:['Varm honning, sukker og smør, og lad det køle lidt.', 'Rør æg, krydderier, natron og mel i.', 'Rul dejen ud, og stik hjerter ud.', 'Bag ved 180 grader i 10 min., og pynt med glasur.']},
{id:'n24-julb7-konfekt',kat:'Julebag',navn:'Hjemmelavet marcipankonfekt',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['200 g marcipan', '100 g mørk chokolade', '50 g nougat', '12 valnødder', '2 spsk flormelis'],
 trin:['Rul marcipanen i små kugler, og tryk et stykke nougat ind i nogle af dem.', 'Tryk en valnød på resten.', 'Dyp konfekten i smeltet chokolade.', 'Lad den stivne på bagepapir.']},
{id:'n24-julb7-julestjerner',kat:'Julebag',navn:'Julestjerner af butterdej med blommemos',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['2 ruller butterdej', '1 glas blommemos', '1 æg', 'flormelis'],
 trin:['Skær butterdejen i firkanter.', 'Lav snit fra hjørnerne mod midten, og kom blommemos i midten.', 'Fold hver anden flig ind til en stjerne, og pensl med æg.', 'Bag ved 200 grader i 15 min., og drys flormelis på.']},
{id:'n24-julb7-kanelkugler',kat:'Julebag',navn:'Kanelkugler uden bagning',foto:'',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['150 g havregryn', '75 g smør', '50 g sukker', '2 spsk kakao', '1 tsk kanel', '2 spsk kaffe', 'kokosmel'],
 trin:['Rør alt sammen.', 'Rul små kugler.', 'Vend dem i kokos.', 'Stil dem koldt.']},
{id:'n24-julb7-gaasebryst',kat:'Julemad',navn:'Brun sovs til julemaden',foto:'',tid:20,portioner:4,tags:['vegetar'],
 ing:['5 dl stegesky eller bouillon', '1 dl fløde', '3 spsk mel', '1 spsk ribsgelé', 'kulør', 'salt', 'peber'],
 trin:['Kog skyen op.', 'Jævn med mel rørt ud i koldt vand.', 'Rør fløde og ribsgelé i.', 'Smag til med kulør, salt og peber.']},
{id:'n24-ky8-kylling-bacon-ovn',kat:'Kød & fars',navn:'Kyllingebryst svøbt i bacon med kartoffelbåde',foto:'',tid:50,portioner:4,tags:[],
 ing:['4 kyllingebryst', '8 skiver bacon', '1 kg kartofler', '2 spsk olie', '1 tsk rosmarin', 'salat'],
 trin:['Skær kartoflerne i både, vend dem i olie og rosmarin, og bag ved 200 grader i 15 min.', 'Svøb kyllingen i bacon.', 'Læg den i fadet, og bag 25 min. mere.', 'Servér med salat.']},
{id:'n24-ky8-svinemorbrad-bacon',kat:'Kød & fars',navn:'Mørbradbøffer med bløde løg',foto:'',tid:35,portioner:4,tags:[],
 ing:['1 svinemørbrad', '2 løg', '30 g smør', '2 dl fløde', '1 dl bouillon', '1 kg kartofler'],
 trin:['Skær mørbraden i bøffer, og tryk dem flade.', 'Steg dem 3 min. på hver side.', 'Steg løgene bløde, og hæld fløde og bouillon på.', 'Servér med kartofler.']},
{id:'n24-ky8-chili-cheese-gratin',kat:'Kød & fars',navn:'Chili-ostegratin med tortillachips',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '1 løg', '1 dåse kidneybønner', '1 dåse hakkede tomater', '1 pose tacokrydderi', '150 g tortillachips', '150 g revet ost', 'creme fraiche'],
 trin:['Brun kød og løg med krydderiet.', 'Tilsæt bønner og tomat, og simr 10 min.', 'Kom det i et fad, læg chips ovenpå, og drys ost over.', 'Bag ved 220 grader i 10 min., og servér med creme fraiche.']},
{id:'n24-ky8-kyllingepie',kat:'Kød & fars',navn:'Kyllingepie med butterdej',foto:'',tid:60,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '1 porre', '2 gulerødder', '200 g champignon', '2 dl fløde', '1 dl bouillon', '1 spsk mel', '1 rulle butterdej', '1 æg'],
 trin:['Steg kylling og grøntsager.', 'Drys mel over, og rør fløde og bouillon i.', 'Kom fyldet i et fad, og læg butterdejen over.', 'Pensl med æg, og bag ved 200 grader i 25 min.']},
{id:'n24-fi8-laks-teriyaki-groent',kat:'Fisk',navn:'Laks på bagepladen med sød kartoffel og broccoli',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g laks', '2 søde kartofler', '1 broccoli', '2 spsk olie', '3 spsk teriyakisovs', 'sesamfrø'],
 trin:['Skær kartoflerne i tern, vend dem i olie, og bag ved 200 grader i 15 min.', 'Læg laks og broccoli på pladen.', 'Pensl laksen med teriyaki, og bag 15 min. mere.', 'Drys sesam over.']},
{id:'n24-fi8-fiskefilet-ovn',kat:'Fisk',navn:'Panerede fiskefileter i ovn med remoulade',foto:'',tid:30,portioner:4,tags:['billig'],
 ing:['4 fiskefileter (sej eller rødspætte)', '1 æg', '1 dl rasp', '800 g kartofler', 'remoulade', 'citron'],
 trin:['Vend fisken i æg og rasp.', 'Læg den på bagepapir, dryp med olie, og bag ved 220 grader i 15 min.', 'Kog kartoflerne.', 'Servér med remoulade og citron.']},
{id:'n24-fi8-rejesuppe',kat:'Fisk',navn:'Cremet rejesuppe med dild',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g rejer', '1 løg', '1 porre', '2 kartofler', '1 l fiskebouillon', '2 dl fløde', 'dild'],
 trin:['Kog løg, porre og kartofler i bouillonen i 15 min.', 'Blend suppen, og rør fløden i.', 'Kom rejerne i.', 'Drys dild over.']},
{id:'n24-ve8-ost-groentstaerte',kat:'Grønt & vegetar',navn:'Porre-ostetærte',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 tærtebund', '3 porrer', '3 æg', '2 dl mælk', '150 g revet ost', 'muskat'],
 trin:['Svits porrerne bløde.', 'Fordel dem i tærtebunden.', 'Pisk æg, mælk, ost og muskat, og hæld det over.', 'Bag ved 200 grader i 35 min.']},
{id:'n24-ve8-pasta-svampe',kat:'Grønt & vegetar',navn:'Pasta med svampe, spinat og ricotta',foto:'',tid:25,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['400 g pasta', '300 g svampe', '100 g spinat', '250 g ricotta', '2 fed hvidløg', '30 g parmesan', 'citron'],
 trin:['Kog pastaen.', 'Steg svampe og hvidløg.', 'Vend spinat, ricotta og lidt pastavand i.', 'Vend pastaen i, og smag til med citron og parmesan.']},
{id:'n24-ve8-groentsagsboller',kat:'Grønt & vegetar',navn:'Grøntsagsfrikadeller med yoghurtdressing',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['2 gulerødder', '1 squash', '2 æg', '1 dl havregryn', '50 g feta', '1 løg', '2 dl yoghurt', '1 fed hvidløg'],
 trin:['Riv gulerødder og squash, og pres væden fra.', 'Rør æg, havregryn, feta og løg i.', 'Steg små frikadeller.', 'Servér med yoghurt rørt med hvidløg.']},
{id:'n24-de8-julekage-is',kat:'Kage & dessert',navn:'Juleparfait med nougat',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['4 æggeblommer', '100 g sukker', '4 dl piskefløde', '100 g nougat', '50 g hakkede mandler'],
 trin:['Pisk blommer og sukker hvidt.', 'Pisk fløden let, og vend den i.', 'Rør hakket nougat og mandler i.', 'Frys i en form i 6 timer.']},
{id:'n24-de8-aeblekage-dansk',kat:'Kage & dessert',navn:'Gammeldags æblekage',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['1 kg æbler', '100 g sukker', '200 g makroner eller rasp', '50 g smør', '2,5 dl piskefløde', 'ribsgelé'],
 trin:['Kog æblerne til mos med sukker.', 'Rist makroner eller rasp i smør med lidt sukker.', 'Læg mos og krummer i lag i en skål.', 'Pynt med flødeskum og ribsgelé.']}
]);
Object.assign(CA_PRIS,{"n24-jul7-andesteg": 110.0, "n24-jul7-flaeskesteg-glaseret": 45.0, "n24-jul7-hjemme-rodkaal": 14.0, "n24-jul7-laks-gravad": 60.0, "n24-jul7-kalkun": 60.0, "n24-jul7-juleand-rester": 30.0, "n24-jul7-brunkaal": 28.0, "n24-jul7-ribbensteg": 40.0, "n24-jul7-juleskinke": 50.0, "n24-julb7-honningkager": 16.0, "n24-julb7-konfekt": 30.0, "n24-julb7-julestjerner": 14.0, "n24-julb7-kanelkugler": 12.0, "n24-julb7-gaasebryst": 8.0, "n24-ky8-kylling-bacon-ovn": 34.0, "n24-ky8-svinemorbrad-bacon": 40.0, "n24-ky8-chili-cheese-gratin": 28.0, "n24-ky8-kyllingepie": 30.0, "n24-fi8-laks-teriyaki-groent": 46.0, "n24-fi8-fiskefilet-ovn": 26.0, "n24-fi8-rejesuppe": 34.0, "n24-ve8-ost-groentstaerte": 20.0, "n24-ve8-pasta-svampe": 22.0, "n24-ve8-groentsagsboller": 14.0, "n24-de8-julekage-is": 28.0, "n24-de8-aeblekage-dansk": 18.0});
// Version 69
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 70
STD_OPSKRIFTER.push(...[
{id:'n24-dk9-gule-aerter',kat:'Danske klassikere',navn:'Gule ærter med flæsk og pølse',foto:'',tid:150,portioner:4,tags:['billig'],
 ing:['500 g gule flækærter', '1,5 l vand', '500 g saltet flæsk', '4 medisterpølser eller 1 kogepølse', '2 gulerødder', '1 porre', '1 selleri', '3 kartofler', 'timian', 'sennep', 'rugbrød'],
 trin:['Kog ærterne i vandet i 1 time, og rør ofte.', 'Kog flæsket for sig i 1 time.', 'Kom grøntsager og kartofler i ærterne, og kog 30 min. Varm pølserne med.', 'Servér suppen med flæsk, pølse, sennep og rugbrød.']},
{id:'n24-dk9-oksesteg',kat:'Danske klassikere',navn:'Gammeldags oksesteg med waldorfsalat',foto:'',tid:120,portioner:4,tags:[],
 ing:['1,2 kg oksesteg (culotte eller tyksteg)', '1 kg kartofler', '1 glas surt', '4 dl bouillon', '1 dl fløde', '2 spsk mel', '2 æbler', '2 stænger selleri', '50 g valnødder', '1 dl creme fraiche'],
 trin:['Brun stegen, og steg den ved 160 grader til 58 grader i midten.', 'Lad den hvile 15 min.', 'Lav sovs af skyen, bouillon, fløde og mel.', 'Servér med kartofler, surt og waldorfsalat.']},
{id:'n24-dk9-kogt-torsk',kat:'Danske klassikere',navn:'Kogt torsk nytårsstil med sennepssovs og rødbeder',foto:'',tid:40,portioner:4,tags:[],
 ing:['1 kg torsk i skiver', '1 kg kartofler', '50 g smør', '3 spsk mel', '4 dl fiskefond', '2 spsk sennep', '2 kogte æg', 'peberrod', 'rødbeder'],
 trin:['Kog torsken i saltet vand i 8 min.', 'Lav sennepssovs af smør, mel, fond og sennep.', 'Kog kartoflerne.', 'Servér med hakket æg, peberrod og rødbeder.']},
{id:'n24-dk9-stjerneskud',kat:'Danske klassikere',navn:'Stjerneskud med rødspætte og rejer',foto:'',tid:30,portioner:4,tags:[],
 ing:['4 rødspættefileter', '200 g rejer', '4 skiver franskbrød', '1 dl mayonnaise', '1 spsk ketchup', 'salat', 'asparges', 'citron', 'kaviar'],
 trin:['Rist brødet.', 'Steg halvdelen af fisken paneret, og damp resten.', 'Læg salat, begge slags fisk og rejer på brødet.', 'Pynt med dressing, asparges, citron og kaviar.']},
{id:'n24-dk9-pariserbof',kat:'Danske klassikere',navn:'Pariserbøf',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g hakket oksekød', '4 skiver franskbrød', '30 g smør', '4 æggeblommer', 'kapers', 'rødbeder', 'peberrod', '1 løg'],
 trin:['Form 4 tynde bøffer.', 'Steg brødet i smør, og steg bøfferne kort.', 'Læg bøfferne på brødet.', 'Pynt med æggeblomme, kapers, rødbeder, peberrod og løg.']},
{id:'n24-kin4-char-siu',kat:'Kinesisk',navn:'Char siu (kinesisk barbecue-svinekød)',foto:'',tid:90,portioner:4,tags:[],
 ing:['800 g svinenakke', '3 spsk hoisinsovs', '2 spsk sojasovs', '2 spsk honning', '1 tsk five spice', '2 fed hvidløg', '300 g ris', 'pak choi'],
 trin:['Rør marinade af hoisin, soja, honning, five spice og hvidløg.', 'Mariner kødet i 1 time.', 'Steg ved 200 grader i 45 min., og pensl undervejs.', 'Skær i skiver, og servér med ris og pak choi.']},
{id:'n24-kin4-ingefaerfisk',kat:'Kinesisk',navn:'Dampet fisk med ingefær og forårsløg',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['600 g torsk eller sej', '1 stk ingefær', '4 forårsløg', '3 spsk sojasovs', '2 spsk olie', '300 g ris'],
 trin:['Læg fisken på en tallerken, og drys ingefær i strimler over.', 'Damp den 10 min.', 'Kom forårsløg og soja på.', 'Hæld meget varm olie over, og servér med ris.']},
{id:'n24-kin4-sesam-nudler',kat:'Kinesisk',navn:'Kolde sesamnudler med agurk',foto:'',tid:15,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['300 g nudler', '3 spsk tahin eller peanutbutter', '3 spsk sojasovs', '1 spsk eddike', '1 spsk sesamolie', '1 tsk sukker', '1 agurk', 'sesamfrø'],
 trin:['Kog nudlerne, og skyl dem kolde.', 'Rør tahin, soja, eddike, sesamolie og sukker.', 'Vend nudlerne i sovsen.', 'Kom agurk i strimler og sesam på.']},
{id:'n24-kin4-auberginer',kat:'Kinesisk',navn:'Kinesiske auberginer i hvidløgssovs',foto:'',tid:30,portioner:4,tags:['vegetar'],
 ing:['2 auberginer', '4 fed hvidløg', '1 chili', '3 spsk sojasovs', '1 spsk sukker', '1 spsk eddike', '1 tsk maizena', '300 g ris', 'olie'],
 trin:['Skær auberginerne i stave, og steg dem bløde.', 'Tilsæt hvidløg og chili.', 'Rør soja, sukker, eddike og maizena, og hæld det på.', 'Servér med ris.']},
{id:'n24-it4-lasagne-bolognese',kat:'Italien',navn:'Lasagne bolognese med béchamel',foto:'',tid:120,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '1 løg', '1 gulerod', '1 stang selleri', '2 dåser hakkede tomater', '1 dl rødvin', '50 g smør', '50 g mel', '6 dl mælk', '12 lasagneplader', '75 g parmesan'],
 trin:['Lav kødsovs af kød, grøntsager, tomat og vin, og simr 45 min.', 'Lav béchamel af smør, mel og mælk.', 'Læg plader, kødsovs og béchamel i lag.', 'Drys parmesan på, og bag ved 200 grader i 40 min.']},
{id:'n24-it4-saltimbocca',kat:'Italien',navn:'Saltimbocca (kalv med salvie og skinke)',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['8 tynde kalveschnitzler', '8 skiver parmaskinke', '8 salvieblade', '30 g smør', '1 dl hvidvin eller bouillon', '800 g kartofler'],
 trin:['Læg skinke og salvie på kødet, og fæstn med en tandstik.', 'Steg 2 min. på hver side i smør.', 'Hæld vinen på panden, og kog lidt ind.', 'Servér med kartofler.']},
{id:'n24-it4-minestra-pasta',kat:'Italien',navn:'Pasta e fagioli (pasta og bønnesuppe)',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['1 løg', '2 fed hvidløg', '1 dåse borlottibønner', '1 dåse hakkede tomater', '1 l bouillon', '150 g små pasta', 'rosmarin', 'parmesan'],
 trin:['Svits løg og hvidløg.', 'Tilsæt bønner, tomat, bouillon og rosmarin, og kog 10 min.', 'Kom pastaen i, og kog til den er mør.', 'Servér med parmesan.']},
{id:'n24-in4-dal-tadka',kat:'Indien',navn:'Dal tadka (gule linser med krydret olie)',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['250 g gule eller røde linser', '1 tsk gurkemeje', '1 l vand', '2 spsk smør', '1 tsk spidskommen', '2 fed hvidløg', '1 chili', '1 tomat', '200 g ris'],
 trin:['Kog linserne med gurkemeje i vandet i 20 min.', 'Steg spidskommen, hvidløg og chili i smør.', 'Hæld det over linserne, og rør tomat i.', 'Servér med ris.']},
{id:'n24-th4-larb',kat:'Thailand',navn:'Larb (thai-salat med hakket kylling)',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['400 g hakket kylling', '2 limefrugter', '2 spsk fiskesovs', '1 rødløg', 'mynte', 'koriander', '1 chili', 'salatblade'],
 trin:['Steg kyllingen.', 'Rør lime og fiskesovs i.', 'Vend løg, chili og urter i.', 'Servér i salatblade.']},
{id:'n24-jp4-sukiyaki',kat:'Japan',navn:'Sukiyaki (oksekød og grønt i sød soja)',foto:'',tid:30,portioner:4,tags:[],
 ing:['400 g oksekød i tynde skiver', '200 g tofu', '200 g svampe', '1 porre', '200 g spinat', '1 dl sojasovs', '3 spsk sukker', '1 dl vand', '300 g ris'],
 trin:['Kog soja, sukker og vand.', 'Kom grøntsager og tofu i, og kog 5 min.', 'Læg kødet ovenpå, og kog det kort.', 'Servér med ris.']},
{id:'n24-mx4-burrito',kat:'Mexicansk & street food',navn:'Burritos med ris, bønner og kylling',foto:'',tid:35,portioner:4,tags:[],
 ing:['8 store tortillas', '400 g kyllingebryst', '1 tsk spidskommen', '1 tsk paprika', '200 g kogte ris', '1 dåse sorte bønner', '150 g revet ost', 'salsa', 'creme fraiche'],
 trin:['Steg kyllingen med krydderierne.', 'Varm bønnerne.', 'Fyld tortillaerne med ris, bønner, kylling, ost og salsa.', 'Fold dem stramt, og steg dem kort på panden.']},
{id:'n24-mx4-chilaquiles',kat:'Mexicansk & street food',navn:'Nachos i ovn med hakket kød',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['300 g tortillachips', '400 g hakket oksekød', '1 pose tacokrydderi', '1 dåse bønner', '200 g revet ost', '1 avocado', 'salsa', 'creme fraiche'],
 trin:['Brun kødet med krydderiet.', 'Læg chips, kød, bønner og ost i lag på en bageplade.', 'Bag ved 220 grader i 8 min.', 'Kom avocado, salsa og creme fraiche på.']},
{id:'n24-us4-buffalo',kat:'USA',navn:'Stærke kyllingevinger med blåskimmelost-dip',foto:'',tid:60,portioner:4,tags:[],
 ing:['1,2 kg kyllingevinger', '2 tsk paprika', '1 tsk hvidløgspulver', '1 dl hot sauce', '50 g smør', '1 dl creme fraiche', '50 g blåskimmelost', 'selleristænger'],
 trin:['Krydr vingerne, og bag dem ved 220 grader i 45 min.', 'Smelt smør, og rør hot sauce i.', 'Vend vingerne i sovsen.', 'Rør dip af creme fraiche og blåskimmelost, og servér med selleri.']},
{id:'n24-us4-pancakes',kat:'USA',navn:'Amerikanske pandekager med sirup',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['250 g hvedemel', '2 tsk bagepulver', '2 spsk sukker', '2 æg', '3 dl mælk', '50 g smeltet smør', 'ahornsirup', 'bær'],
 trin:['Bland det tørre.', 'Rør æg, mælk og smør i.', 'Steg tykke små pandekager på panden.', 'Servér med sirup og bær.']},
{id:'n24-me4-mujaddara',kat:'Mellemøsten',navn:'Mujaddara (linser og ris med stegte løg)',foto:'',tid:50,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g grønne linser', '200 g ris', '4 løg', '1 tsk spidskommen', '4 spsk olie', '2 dl yoghurt', 'agurk'],
 trin:['Kog linserne i 15 min.', 'Tilsæt ris, spidskommen og vand, og kog under låg i 15 min.', 'Steg løgene sprøde og brune.', 'Kom løgene over, og servér med yoghurt og agurk.']},
{id:'n24-de9-pandekagelagkage',kat:'Kage & dessert',navn:'Pandekagelagkage med flødeskum og bær',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['12 tynde pandekager', '3 dl piskefløde', '2 spsk sukker', '300 g bær', 'syltetøj'],
 trin:['Pisk fløden med sukker.', 'Læg pandekager i lag med syltetøj, flødeskum og bær.', 'Pynt toppen med bær.']},
{id:'n24-de9-frugtsalat',kat:'Kage & dessert',navn:'Frisk frugtsalat med vaniljeyoghurt',foto:'',tid:15,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['2 æbler', '2 bananer', '2 appelsiner', '200 g vindruer', '1 kiwi', '3 dl yoghurt', '1 tsk vanilje', '1 spsk honning'],
 trin:['Skær frugten i stykker.', 'Rør yoghurt med vanilje og honning.', 'Servér frugten med yoghurten.']},
{id:'n24-de9-fastelavnsboller',kat:'Bagning & kager',navn:'Fastelavnsboller med creme',foto:'',tid:120,portioner:4,tags:['vegetar'],
 ing:['1 portion wienerdej eller butterdej', '2,5 dl vaniljecreme', '100 g flormelis', '2 spsk kakao', 'hindbærsyltetøj'],
 trin:['Skær dejen i firkanter.', 'Kom creme i midten, og fold hjørnerne ind.', 'Bag ved 200 grader i 15 min.', 'Kom glasur af flormelis og kakao på.']}
]);
Object.assign(CA_PRIS,{"n24-dk9-gule-aerter": 28.0, "n24-dk9-oksesteg": 70.0, "n24-dk9-kogt-torsk": 60.0, "n24-dk9-stjerneskud": 46.0, "n24-dk9-pariserbof": 36.0, "n24-kin4-char-siu": 34.0, "n24-kin4-ingefaerfisk": 42.0, "n24-kin4-sesam-nudler": 16.0, "n24-kin4-auberginer": 16.0, "n24-it4-lasagne-bolognese": 36.0, "n24-it4-saltimbocca": 52.0, "n24-it4-minestra-pasta": 12.0, "n24-in4-dal-tadka": 10.0, "n24-th4-larb": 24.0, "n24-jp4-sukiyaki": 50.0, "n24-mx4-burrito": 28.0, "n24-mx4-chilaquiles": 26.0, "n24-us4-buffalo": 32.0, "n24-us4-pancakes": 12.0, "n24-me4-mujaddara": 10.0, "n24-de9-pandekagelagkage": 24.0, "n24-de9-frugtsalat": 20.0, "n24-de9-fastelavnsboller": 20.0});
// Version 71
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 72
STD_OPSKRIFTER.push(...[
{id:'n24-tr-iskender',kat:'Tyrkiet',navn:'Iskender kebab med yoghurt og tomatsmør',foto:'',tid:45,portioner:4,tags:[],
 ing:['500 g lammekød eller oksekød i tynde strimler', '2 tsk paprika', '1 tsk spidskommen', '4 pitabrød', '3 dl yoghurt', '1 fed hvidløg', '1 dåse hakkede tomater', '50 g smør'],
 trin:['Krydr kødet, og steg det sprødt.', 'Skær pitabrødene i tern, og læg dem på et fad.', 'Kog tomaten ind med lidt smør, og kom den over brødet sammen med kødet.', 'Kom hvidløgsyoghurt ved siden af, og hæld brunet smør over.']},
{id:'n24-tr-lahmacun',kat:'Tyrkiet',navn:'Lahmacun (tyrkisk pizza med krydret kød)',foto:'',tid:45,portioner:4,tags:[],
 ing:['1 portion pizzadej', '300 g hakket lam eller okse', '1 løg', '1 peberfrugt', '2 spsk tomatpuré', '1 tsk paprika', '1 tsk spidskommen', 'persille', 'citron', 'rødløg'],
 trin:['Blend løg og peberfrugt, og rør det i kødet med puré og krydderier.', 'Rul dejen meget tyndt ud, og smør kødet tyndt på.', 'Bag ved 250 grader i 8 min.', 'Kom persille, rødløg og citron på, og rul dem sammen.']},
{id:'n24-tr-menemen',kat:'Tyrkiet',navn:'Menemen (tyrkisk æggeret)',foto:'',tid:20,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['2 peberfrugter', '1 løg', '4 tomater', '6 æg', '1 tsk chiliflager', '2 spsk olivenolie', 'brød'],
 trin:['Steg peberfrugt og løg bløde.', 'Tilsæt tomaterne, og kog 5 min.', 'Rør æggene i, til de netop er stivnet.', 'Drys chili over, og servér med brød.']},
{id:'n24-tr-kofte',kat:'Tyrkiet',navn:'Köfte med bulgursalat',foto:'',tid:40,portioner:4,tags:[],
 ing:['500 g hakket lam eller okse', '1 løg', '1 tsk spidskommen', '1 tsk paprika', 'persille', '150 g bulgur', '2 tomater', '1 agurk', '1 citron'],
 trin:['Rør farsen med løg, krydderier og persille.', 'Form aflange bøffer, og steg dem.', 'Kog bulguren, og vend den med tomat, agurk, citron og persille.']},
{id:'n24-tr-linsesuppe',kat:'Tyrkiet',navn:'Tyrkisk linsesuppe (mercimek)',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['250 g røde linser', '1 løg', '1 gulerod', '1 spsk tomatpuré', '1 tsk spidskommen', '1,2 l bouillon', '30 g smør', '1 tsk paprika', 'citron'],
 trin:['Svits løg og gulerod.', 'Tilsæt linser, puré, spidskommen og bouillon, og kog 20 min.', 'Blend suppen.', 'Hæld paprikasmør over, og servér med citron.']},
{id:'n24-tr-baklava',kat:'Tyrkiet',navn:'Baklava med valnødder',foto:'',tid:75,portioner:4,tags:['vegetar'],
 ing:['1 pakke filodej', '200 g smør', '250 g valnødder eller pistacienødder', '1 tsk kanel', '250 g sukker', '2 dl vand', '1 citron'],
 trin:['Smør filoplader, og læg halvdelen i lag i et fad.', 'Drys hakkede nødder og kanel over, og læg resten af pladerne ovenpå.', 'Skær i ruder, og bag ved 175 grader i 40 min.', 'Kog sukker, vand og citron til sirup, og hæld den over den varme kage.']},
{id:'n24-pt-bacalhau',kat:'Portugal',navn:'Bacalhau à Brás (klipfisk med kartofler og æg)',foto:'',tid:40,portioner:4,tags:[],
 ing:['400 g udvandet klipfisk eller torsk', '600 g kartofler', '2 løg', '6 æg', '50 g sorte oliven', 'persille', 'olivenolie'],
 trin:['Skær kartoflerne i tynde strimler, og steg dem sprøde.', 'Steg løgene bløde, og kom fisken i stykker i.', 'Tilsæt kartofler og sammenpiskede æg, og rør til æggene er cremede.', 'Pynt med oliven og persille.']},
{id:'n24-pt-piri-piri',kat:'Portugal',navn:'Piri piri-kylling',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '2 chili', '4 fed hvidløg', '1 citron', '2 tsk paprika', '3 spsk olivenolie', '1 kg kartofler', 'salat'],
 trin:['Blend chili, hvidløg, citron, paprika og olie.', 'Gnid lårene med marinaden.', 'Bag ved 200 grader i 45 min. med kartofler i både.', 'Servér med salat.']},
{id:'n24-pt-caldo-verde',kat:'Portugal',navn:'Caldo verde (grønkålssuppe med pølse)',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['1 kg kartofler', '1 løg', '2 fed hvidløg', '1,5 l bouillon', '200 g grønkål', '150 g chorizo', 'olivenolie'],
 trin:['Kog kartofler, løg og hvidløg i bouillonen i 20 min.', 'Mos eller blend suppen.', 'Kom grønkål i fine strimler i, og kog 5 min.', 'Læg skiver af stegt chorizo på.']},
{id:'n24-pt-pasteis',kat:'Portugal',navn:'Pastéis de nata (portugisiske creme-tærter)',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 rulle butterdej', '3 æggeblommer', '75 g sukker', '2 spsk maizena', '2,5 dl mælk', '1 dl fløde', '1 citron', 'kanel'],
 trin:['Rul butterdejen sammen, skær skiver, og tryk dem ud i en muffinform.', 'Kog mælk, fløde, sukker, maizena og citronskal til en creme, og rør blommerne i.', 'Fyld formene.', 'Bag ved 250 grader i 12–15 min., og drys kanel over.']},
{id:'n24-id-nasi-goreng',kat:'Indonesien',navn:'Nasi goreng (indonesiske stegte ris)',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['500 g kogte ris (kolde)', '300 g kyllingebryst', '2 fed hvidløg', '1 chili', '3 spsk ketjap manis eller sojasovs med sukker', '4 æg', 'agurk', 'rejechips'],
 trin:['Steg kyllingen i strimler med hvidløg og chili.', 'Kom risene i, og steg dem varme.', 'Vend ketjap manis i.', 'Servér med spejlæg, agurk og rejechips.']},
{id:'n24-id-satay',kat:'Indonesien',navn:'Kyllingesatay med peanutsovs',foto:'',tid:45,portioner:4,tags:[],
 ing:['600 g kyllingebryst', '2 spsk sojasovs', '1 tsk gurkemeje', '4 spsk peanutbutter', '1 dl kokosmælk', '1 lime', '1 tsk chili', '300 g ris', 'agurk'],
 trin:['Skær kyllingen i strimler, mariner i soja og gurkemeje, og sæt på spyd.', 'Steg eller grill spyddene 8 min.', 'Varm peanutbutter, kokosmælk, lime og chili til en sovs.', 'Servér med ris og agurk.']},
{id:'n24-id-rendang',kat:'Indonesien',navn:'Rendang (tør oksekarry med kokos)',foto:'',tid:150,portioner:4,tags:[],
 ing:['800 g oksebov i tern', '2 løg', '4 fed hvidløg', '1 stk ingefær', '2 stængler citrongræs', '2 tsk chili', '1 tsk gurkemeje', '1 dåse kokosmælk', '1 kanelstang', '300 g ris'],
 trin:['Blend løg, hvidløg, ingefær, citrongræs og krydderier til en pasta.', 'Steg pastaen, og brun kødet i den.', 'Hæld kokosmælk ved, og simr uden låg i 2 timer, til sovsen er næsten kogt ind.', 'Servér med ris.']},
{id:'n24-id-gado-gado',kat:'Indonesien',navn:'Gado-gado (grøntsager med peanutsovs)',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['4 kartofler', '200 g grønne bønner', '¼ spidskål', '100 g bønnespirer', '4 æg', '200 g tofu', '4 spsk peanutbutter', '2 spsk sojasovs', '1 lime', '1 dl vand'],
 trin:['Kog kartofler, bønner og kål, og kog æggene.', 'Steg tofuen.', 'Rør peanutbutter, soja, lime og vand til en sovs.', 'Anret grønt, æg og tofu, og hæld sovsen over.']},
{id:'n24-ph-adobo',kat:'Indonesien',navn:'Filippinsk kyllinge-adobo',foto:'',tid:50,portioner:4,tags:[],
 ing:['8 kyllingelår', '1 dl sojasovs', '1 dl eddike', '6 fed hvidløg', '3 laurbærblade', '1 tsk sort peber', '300 g ris'],
 trin:['Kom alt undtagen risene i en gryde.', 'Simr under låg i 30 min.', 'Tag låget af, og kog sovsen lidt ind.', 'Servér med ris.']},
{id:'n24-ph-lumpia',kat:'Indonesien',navn:'Lumpia (filippinske forårsruller)',foto:'',tid:45,portioner:4,tags:[],
 ing:['12 forårsrulleplader', '300 g hakket svinekød', '1 gulerod', '¼ spidskål', '1 løg', '2 spsk sojasovs', 'olie', 'sød chilisovs'],
 trin:['Steg kødet med de fint snittede grøntsager og soja.', 'Rul fyldet stramt ind i pladerne.', 'Steg dem sprøde i olie, eller bag dem ved 210 grader i 20 min.', 'Servér med sød chilisovs.']},
{id:'n24-my-laksa',kat:'Indonesien',navn:'Laksa (malaysisk kokosnudelsuppe)',foto:'',tid:35,portioner:4,tags:[],
 ing:['3 spsk rød karrypasta', '1 dåse kokosmælk', '8 dl hønsebouillon', '300 g kyllingebryst', '200 g rejer', '250 g risnudler', '100 g bønnespirer', '1 lime', 'koriander'],
 trin:['Steg karrypastaen, og hæld kokosmælk og bouillon ved.', 'Kog kyllingen i suppen i 10 min., og skær den i skiver.', 'Kom rejerne i.', 'Servér over nudler med spirer, lime og koriander.']},
{id:'n24-af-jollof',kat:'Afrika',navn:'Jollof-ris med kylling (Vestafrika)',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '300 g ris', '1 løg', '2 peberfrugter', '1 dåse hakkede tomater', '2 spsk tomatpuré', '1 tsk timian', '1 tsk karry', '1 chili', '6 dl bouillon'],
 trin:['Brun lårene, og tag dem af.', 'Blend løg, peberfrugt, tomat og chili, og kog det med puré i 10 min.', 'Rør ris, krydderier og bouillon i, og læg kyllingen ovenpå.', 'Kog under låg ved svag varme i 25 min.']},
{id:'n24-af-bobotie',kat:'Afrika',navn:'Bobotie (sydafrikansk krydret kødfad)',foto:'',tid:60,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '1 løg', '2 tsk karry', '1 tsk gurkemeje', '2 spsk chutney', '50 g rosiner', '1 skive brød', '2,5 dl mælk', '2 æg', '300 g ris'],
 trin:['Brun kød og løg med karry og gurkemeje.', 'Tilsæt chutney, rosiner og brød udblødt i halvdelen af mælken, og kom det i et fad.', 'Pisk æg med resten af mælken, og hæld det over.', 'Bag ved 180 grader i 30 min., og servér med gule ris.']},
{id:'n24-af-etiopisk-linse',kat:'Afrika',navn:'Misir wat (etiopisk linsegryde)',foto:'',tid:40,portioner:4,tags:['vegetar', 'billig'],
 ing:['250 g røde linser', '2 løg', '3 fed hvidløg', '1 stk ingefær', '2 spsk berbere eller paprika og chili', '2 spsk tomatpuré', '30 g smør', '8 dl vand', 'brød'],
 trin:['Svits løgene langsomt bløde.', 'Tilsæt hvidløg, ingefær, krydderi og puré.', 'Kom linser og vand i, og kog 25 min.', 'Rør smør i, og servér med fladbrød.']},
{id:'n24-af-peanutgryde',kat:'Afrika',navn:'Vestafrikansk peanutgryde med søde kartofler',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['2 søde kartofler', '1 løg', '2 fed hvidløg', '1 stk ingefær', '1 dåse hakkede tomater', '4 spsk peanutbutter', '7 dl bouillon', '150 g spinat', '1 dåse kikærter', '200 g ris'],
 trin:['Svits løg, hvidløg og ingefær.', 'Tilsæt kartofler, tomat, peanutbutter og bouillon, og kog 20 min.', 'Kom kikærter og spinat i.', 'Servér med ris.']},
{id:'n24-af-koshari',kat:'Afrika',navn:'Koshari (egyptisk ris, linser og pasta)',foto:'',tid:50,portioner:4,tags:['vegetar', 'billig'],
 ing:['150 g grønne linser', '150 g ris', '150 g makaroni', '1 dåse kikærter', '3 løg', '1 dåse hakkede tomater', '2 fed hvidløg', '1 spsk eddike', '1 tsk spidskommen', 'olie'],
 trin:['Kog linser, ris og pasta hver for sig.', 'Steg løgene sprøde.', 'Kog tomat, hvidløg, eddike og spidskommen til en sovs.', 'Læg det hele i lag, og kom kikærter, sovs og løg på.']},
{id:'n24-ar-chimichurri',kat:'Argentina',navn:'Bøf med chimichurri',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['4 bøffer (entrecote eller flanksteak)', '1 bundt persille', '3 fed hvidløg', '1 tsk oregano', '1 chili', '3 spsk eddike', '1 dl olivenolie', '800 g kartofler'],
 trin:['Hak persille, hvidløg og chili fint, og rør med oregano, eddike og olie.', 'Steg bøfferne 3 min. på hver side, og lad dem hvile.', 'Bag eller kog kartoflerne.', 'Servér bøfferne med chimichurri.']},
{id:'n24-ar-empanadas',kat:'Argentina',navn:'Empanadas med oksekød',foto:'',tid:60,portioner:4,tags:[],
 ing:['2 ruller butterdej', '400 g hakket oksekød', '1 løg', '1 peberfrugt', '1 tsk spidskommen', '1 tsk paprika', '2 kogte æg', '50 g oliven', '1 æg'],
 trin:['Steg kød, løg og peberfrugt med krydderierne.', 'Rør hakket æg og oliven i.', 'Stik cirkler ud af dejen, fyld dem, og fold dem.', 'Pensl med æg, og bag ved 200 grader i 20 min.']},
{id:'n24-ar-dulce',kat:'Argentina',navn:'Alfajores med dulce de leche',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['200 g maizena', '100 g hvedemel', '1 tsk bagepulver', '125 g smør', '75 g sukker', '2 æggeblommer', '1 dåse dulce de leche (karamel)', 'kokosmel'],
 trin:['Rør smør og sukker, og rør blommer, maizena, mel og bagepulver i.', 'Rul dejen ud, og stik små runde kager ud.', 'Bag ved 175 grader i 10 min.', 'Læg to sammen med karamel, og rul kanten i kokos.']},
{id:'n24-ru-borsjtj',kat:'Østeuropa',navn:'Borsjtj (rødbedesuppe)',foto:'',tid:60,portioner:4,tags:['billig'],
 ing:['4 rødbeder', '2 kartofler', '1 gulerod', '1 løg', '¼ hvidkål', '1,5 l bouillon', '2 spsk eddike', 'dild', 'creme fraiche'],
 trin:['Riv rødbeder og gulerod, og snit kålen.', 'Svits løg, gulerod og rødbede.', 'Tilsæt bouillon, kartofler og kål, og kog 25 min.', 'Smag til med eddike, og servér med dild og creme fraiche.']},
{id:'n24-ru-stroganoff',kat:'Østeuropa',navn:'Boeuf stroganoff',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g oksefilet eller tyksteg i strimler', '1 løg', '250 g champignon', '1 spsk sennep', '2 dl creme fraiche', '1 dl bouillon', '300 g ris eller pasta', 'persille'],
 trin:['Steg kødet hurtigt, og tag det af.', 'Steg løg og svampe.', 'Rør sennep, creme fraiche og bouillon i.', 'Kom kødet tilbage, og servér med ris eller pasta.']},
{id:'n24-ru-pelmeni',kat:'Østeuropa',navn:'Pelmeni (russiske dumplings)',foto:'',tid:75,portioner:4,tags:[],
 ing:['300 g hvedemel', '1 æg', '1,5 dl vand', '400 g hakket svin og okse', '1 løg', 'creme fraiche', 'dild', 'smør'],
 trin:['Ælt en dej af mel, æg og vand.', 'Rør fars med revet løg, salt og peber.', 'Rul dejen tyndt ud, stik cirkler ud, fyld og fold dem.', 'Kog dem 6 min., og servér med smør, creme fraiche og dild.']},
{id:'n24-ru-blini',kat:'Østeuropa',navn:'Blinis med røget laks og creme fraiche',foto:'',tid:40,portioner:4,tags:[],
 ing:['150 g boghvedemel', '100 g hvedemel', '10 g gær', '3 dl lunken mælk', '2 æg', '200 g røget laks', '1 dl creme fraiche', 'dild', 'rødløg'],
 trin:['Rør mel, gær og mælk, og lad det hæve 30 min.', 'Rør æggene i.', 'Steg små tykke pandekager.', 'Servér med laks, creme fraiche, løg og dild.']},
{id:'n24-ru-kyllingekiev',kat:'Østeuropa',navn:'Kyllingekiev',foto:'',tid:45,portioner:4,tags:[],
 ing:['4 kyllingebryst', '75 g smør', '2 fed hvidløg', 'persille', '2 æg', '2 dl rasp', '2 spsk mel', '800 g kartofler'],
 trin:['Rør smør med hvidløg og persille, og frys det i 4 små stænger.', 'Skær en lomme i kyllingen, og læg smørret ind.', 'Vend i mel, æg og rasp to gange.', 'Steg gyldne, og bag ved 200 grader i 15 min.']},
{id:'n24-in5-biryani',kat:'Indien',navn:'Kyllinge-biryani',foto:'',tid:60,portioner:4,tags:[],
 ing:['600 g kyllingelår uden ben', '2 dl yoghurt', '2 tsk garam masala', '2 løg', '300 g basmatiris', '1 kanelstang', '4 kardemommekapsler', '6 dl bouillon', 'koriander', 'mynte'],
 trin:['Mariner kyllingen i yoghurt og garam masala.', 'Steg løgene brune, og tag halvdelen fra.', 'Brun kyllingen, kom ris, krydderier og bouillon over, og kog under låg i 20 min.', 'Pynt med de stegte løg og urter.']},
{id:'n24-jp5-ramen',kat:'Japan',navn:'Hjemmelavet ramen med svinekød og æg',foto:'',tid:45,portioner:4,tags:[],
 ing:['1,5 l hønsebouillon', '4 spsk sojasovs', '2 spsk miso', '1 stk ingefær', '2 fed hvidløg', '400 g svinekød (nakke eller mørbrad)', '300 g ramennudler', '4 æg', '4 forårsløg', 'nori'],
 trin:['Kog bouillon med soja, miso, ingefær og hvidløg i 15 min.', 'Steg kødet, og skær det i skiver.', 'Kog æggene 6½ min., og kog nudlerne.', 'Fordel nudler, suppe, kød og halve æg i skåle, og pynt med forårsløg og nori.']},
{id:'n24-it5-gnocchi',kat:'Italien',navn:'Gnocchi med brunet smør og salvie',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['1 kg melede kartofler', '1 æg', '250 g hvedemel', '75 g smør', 'salvie', '50 g parmesan'],
 trin:['Kog kartoflerne, og pres dem.', 'Ælt æg og mel i, og rul pølser, som skæres i stykker.', 'Kog dem, til de flyder op.', 'Vend dem i brunet smør med salvie, og drys parmesan over.']},
{id:'n24-mx5-pozole',kat:'Mexicansk & street food',navn:'Mexicansk tortillasuppe',foto:'',tid:35,portioner:4,tags:[],
 ing:['1 løg', '2 fed hvidløg', '1 dåse hakkede tomater', '1 tsk spidskommen', '1 chili', '1,2 l hønsebouillon', '300 g kogt kylling', '1 dåse sorte bønner', 'tortillachips', 'avocado', 'lime', 'creme fraiche'],
 trin:['Svits løg, hvidløg, chili og spidskommen.', 'Tilsæt tomat og bouillon, og kog 15 min.', 'Kom kylling og bønner i.', 'Servér med tortillachips, avocado, lime og creme fraiche.']},
{id:'n24-gr5-spanakopita',kat:'Grækenland',navn:'Spanakopita (spinat-fetatærte)',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 pakke filodej', '500 g spinat', '200 g feta', '1 løg', '2 æg', 'dild', '75 g smør'],
 trin:['Svits løg og spinat, og lad det dryppe af.', 'Rør feta, æg og dild i.', 'Læg smurte filoplader i et fad, kom fyldet i, og dæk med flere plader.', 'Bag ved 190 grader i 35 min.']},
{id:'n24-me5-fattoush',kat:'Mellemøsten',navn:'Fattoush (salat med sprødt pitabrød)',foto:'',tid:20,portioner:4,tags:['vegetar', 'let'],
 ing:['2 pitabrød', '1 hjertesalat', '3 tomater', '1 agurk', '6 radiser', '1 rødløg', 'persille', 'mynte', '1 citron', '3 spsk olivenolie', '1 tsk sumak'],
 trin:['Rist pitabrødet i stykker sprødt.', 'Skær grøntsagerne.', 'Vend det hele med citron, olie og sumak.', 'Drys urter over.']}
]);
Object.assign(CA_PRIS,{"n24-tr-iskender": 36.0, "n24-tr-lahmacun": 22.0, "n24-tr-menemen": 14.0, "n24-tr-kofte": 26.0, "n24-tr-linsesuppe": 10.0, "n24-tr-baklava": 30.0, "n24-pt-bacalhau": 38.0, "n24-pt-piri-piri": 30.0, "n24-pt-caldo-verde": 18.0, "n24-pt-pasteis": 20.0, "n24-id-nasi-goreng": 22.0, "n24-id-satay": 30.0, "n24-id-rendang": 46.0, "n24-id-gado-gado": 18.0, "n24-ph-adobo": 26.0, "n24-ph-lumpia": 20.0, "n24-my-laksa": 36.0, "n24-af-jollof": 26.0, "n24-af-bobotie": 28.0, "n24-af-etiopisk-linse": 12.0, "n24-af-peanutgryde": 18.0, "n24-af-koshari": 12.0, "n24-ar-chimichurri": 60.0, "n24-ar-empanadas": 22.0, "n24-ar-dulce": 20.0, "n24-ru-borsjtj": 16.0, "n24-ru-stroganoff": 46.0, "n24-ru-pelmeni": 22.0, "n24-ru-blini": 36.0, "n24-ru-kyllingekiev": 32.0, "n24-in5-biryani": 30.0, "n24-jp5-ramen": 34.0, "n24-it5-gnocchi": 16.0, "n24-mx5-pozole": 22.0, "n24-gr5-spanakopita": 24.0, "n24-me5-fattoush": 16.0});
// Version 73
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 74
STD_OPSKRIFTER.push(...[
{id:'n24-dk10-kalvefrikasse',kat:'Danske klassikere',navn:'Kalvefrikassé med asparges og ærter',foto:'',tid:90,portioner:4,tags:[],
 ing:['800 g kalvekød i tern', '1 løg', '2 gulerødder', '1 l bouillon', '1 bundt asparges', '200 g ærter', '30 g smør', '3 spsk mel', '1 dl fløde', '1 citron', '1 kg kartofler'],
 trin:['Kog kødet med løg og gulerod i bouillonen i 1 time.', 'Kog asparges og ærter med de sidste 5 min.', 'Lav en sovs af smør, mel, 5 dl af suppen og fløde, og smag til med citron.', 'Kom kød og grønt i sovsen, og servér med kartofler.']},
{id:'n24-dk10-kyllingefrikasse',kat:'Danske klassikere',navn:'Hønsefrikassé med asparges',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 høne eller 1,2 kg kyllingestykker', '2 gulerødder', '1 porre', '1 glas asparges', '30 g smør', '3 spsk mel', '1 dl fløde', '300 g ris'],
 trin:['Kog kyllingen med grøntsagerne i vand i 1 time.', 'Pil kødet.', 'Lav en sovs af smør, mel, suppe og fløde.', 'Kom kød og asparges i, og servér med ris.']},
{id:'n24-dk10-kartoffelsuppe',kat:'Danske klassikere',navn:'Kartoffelsuppe med sprødt bacon',foto:'',tid:40,portioner:4,tags:['billig'],
 ing:['1 kg kartofler', '2 porrer', '1 løg', '1,2 l bouillon', '1 dl fløde', '150 g bacon', 'purløg'],
 trin:['Kog kartofler, porre og løg i bouillonen i 20 min.', 'Blend suppen, og rør fløden i.', 'Steg baconen sprød.', 'Drys bacon og purløg over.']},
{id:'n24-dk10-bof-lindstrom',kat:'Danske klassikere',navn:'Bøf Lindström',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g hakket oksekød', '100 g syltede rødbeder', '2 spsk kapers', '1 løg', '1 æg', '30 g smør', '1 kg kartofler', 'brun sovs'],
 trin:['Hak rødbeder, kapers og løg fint.', 'Rør det i kødet med ægget.', 'Form 4 bøffer, og steg dem 4 min. på hver side.', 'Servér med kartofler og sovs.']},
{id:'n24-dk10-torskerogn',kat:'Danske klassikere',navn:'Stegt torskerogn med remoulade',foto:'',tid:20,portioner:4,tags:['billig', 'hurtig'],
 ing:['500 g kogt torskerogn', '2 spsk rugmel', '30 g smør', 'remoulade', 'citron', 'rugbrød'],
 trin:['Skær rognen i skiver.', 'Vend den i rugmel.', 'Steg den gylden i smør.', 'Servér med remoulade, citron og rugbrød.']},
{id:'n24-dk10-kaernemaelk',kat:'Danske klassikere',navn:'Kærnemælkskoldskål med kammerjunkere',foto:'',tid:10,portioner:4,tags:['vegetar', 'hurtig'],
 ing:['1 l kærnemælk', '2 æggeblommer (pasteuriserede)', '50 g sukker', '1 citron', '1 vaniljestang', 'kammerjunkere', 'jordbær'],
 trin:['Pisk blommer, sukker og vanilje.', 'Rør kærnemælk og citronsaft i.', 'Stil koldt.', 'Servér med kammerjunkere og jordbær.']},
{id:'n24-kin5-appelsinkylling',kat:'Kinesisk',navn:'Appelsinkylling',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g kyllingebryst', '3 spsk maizena', '1 æg', '2 appelsiner', '3 spsk sojasovs', '2 spsk sukker', '1 spsk eddike', '1 fed hvidløg', '300 g ris', 'olie'],
 trin:['Vend kyllingen i æg og maizena, og steg den sprød.', 'Kog appelsinsaft, -skal, soja, sukker, eddike og hvidløg til en sovs.', 'Jævn den med lidt maizena.', 'Vend kyllingen i, og servér med ris.']},
{id:'n24-kin5-chop-suey',kat:'Kinesisk',navn:'Chop suey med svinekød',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['400 g svinekød i strimler', '200 g bønnespirer', '1 løg', '2 stænger selleri', '200 g champignon', '3 spsk sojasovs', '1 spsk østerssovs', '1 tsk maizena', '300 g ris'],
 trin:['Steg kødet.', 'Tilsæt grøntsagerne, og steg 3 min.', 'Rør sovsene og maizena med lidt vand, og hæld det på.', 'Servér med ris.']},
{id:'n24-kin5-peking-pandekager',kat:'Kinesisk',navn:'Pekingand-pandekager med andebryst',foto:'',tid:45,portioner:4,tags:[],
 ing:['2 andebryst', '1 tsk five spice', '12 små pandekager', '1 agurk', '6 forårsløg', '1 dl hoisinsovs'],
 trin:['Gnid andebrystet med five spice og salt.', 'Steg det på skindsiden i 8 min., vend det, og steg 4 min. Lad det hvile.', 'Skær kødet tyndt, og agurk og forårsløg i strimler.', 'Rul and, grønt og hoisin i pandekagerne.']},
{id:'n24-kin5-oksenudel',kat:'Kinesisk',navn:'Kinesisk oksekødsnudelsuppe',foto:'',tid:60,portioner:4,tags:[],
 ing:['400 g oksekød i tern', '1,5 l bouillon', '4 spsk sojasovs', '1 stk ingefær', '2 stjerneanis', '1 kanelstang', '300 g nudler', '2 pak choi', 'forårsløg'],
 trin:['Brun kødet.', 'Kog det i bouillon med soja og krydderier i 45 min.', 'Kog nudler og pak choi.', 'Servér nudler og kød i suppen med forårsløg.']},
{id:'n24-it6-risotto-svamp',kat:'Italien',navn:'Svamperisotto med parmesan',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['300 g risottoris', '400 g svampe', '1 løg', '1 dl hvidvin eller bouillon', '1,2 l bouillon', '50 g parmesan', '30 g smør', 'timian'],
 trin:['Steg svampene, og tag halvdelen fra.', 'Svits løg og ris, og hæld vinen ved.', 'Tilsæt bouillon lidt ad gangen i 20 min.', 'Rør smør, parmesan og de stegte svampe i.']},
{id:'n24-in6-naan',kat:'Indien',navn:'Hjemmelavet naanbrød',foto:'',tid:90,portioner:4,tags:['vegetar'],
 ing:['300 g hvedemel', '1 tsk gær', '1 tsk sukker', '1 dl yoghurt', '1 dl lunkent vand', '30 g smør', '1 fed hvidløg'],
 trin:['Ælt mel, gær, sukker, yoghurt og vand.', 'Lad dejen hæve 1 time.', 'Del i 6, tryk dem ovale, og steg dem på en meget varm pande.', 'Pensl med hvidløgssmør.']},
{id:'n24-th6-pad-thai',kat:'Thailand',navn:'Pad thai med kylling',foto:'',tid:30,portioner:4,tags:[],
 ing:['250 g risnudler', '300 g kyllingebryst', '2 æg', '100 g bønnespirer', '3 forårsløg', '3 spsk fiskesovs', '2 spsk sukker', '1 lime', '50 g peanuts'],
 trin:['Læg nudlerne i blød.', 'Steg kyllingen, og rør æggene i.', 'Tilsæt nudler, fiskesovs, sukker og limesaft.', 'Vend spirer og forårsløg i, og drys peanuts over.']},
{id:'n24-vi4-pho-bo',kat:'Vietnam',navn:'Pho bo (oksekødssuppe med nudler)',foto:'',tid:60,portioner:4,tags:[],
 ing:['1,5 l oksebouillon', '1 løg', '1 stk ingefær', '2 stjerneanis', '1 kanelstang', '3 spsk fiskesovs', '250 g risnudler', '300 g oksefilet i tynde skiver', 'bønnespirer', 'thaibasilikum', 'lime'],
 trin:['Rist løg og ingefær, og kog dem i bouillonen med krydderierne i 30 min.', 'Si bouillonen, og smag til med fiskesovs.', 'Kog nudlerne, og læg rå kødskiver ovenpå.', 'Hæld kogende bouillon over, og servér med spirer, basilikum og lime.']},
{id:'n24-ko4-kimchi-jjigae',kat:'Korea',navn:'Kimchi-gryde med svinekød og tofu',foto:'',tid:35,portioner:4,tags:[],
 ing:['300 g svinekød', '300 g kimchi', '1 løg', '1 spsk gochujang', '8 dl vand', '300 g tofu', '2 forårsløg', '200 g ris'],
 trin:['Steg kød, kimchi og løg.', 'Tilsæt gochujang og vand, og kog 15 min.', 'Kom tofu i, og kog 5 min.', 'Drys forårsløg over, og servér med ris.']},
{id:'n24-jp6-tonkatsu',kat:'Japan',navn:'Tonkatsu (paneret svinekotelet)',foto:'',tid:30,portioner:4,tags:[],
 ing:['4 svinekoteletter uden ben', '1 æg', '2 dl panko', '2 spsk mel', '¼ spidskål', '4 spsk tonkatsusovs eller brun sovs', '200 g ris'],
 trin:['Vend koteletterne i mel, æg og panko.', 'Steg dem gyldne i olie.', 'Snit kålen meget fint.', 'Servér med ris, kål og sovs.']},
{id:'n24-gr6-gyros',kat:'Grækenland',navn:'Gyros med pommes og tzatziki',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g svinekød i tynde strimler', '2 tsk gyroskrydderi', '4 pitabrød', '600 g frosne pommes frites', '2 dl tzatziki', 'tomat', 'rødløg'],
 trin:['Bag pommes frites i ovnen.', 'Steg kødet sprødt med krydderiet.', 'Varm pitabrødene.', 'Fyld dem med kød, pommes, tzatziki, tomat og løg.']},
{id:'n24-fr5-croque',kat:'Frankrig',navn:'Croque monsieur',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['8 skiver toastbrød', '8 skiver skinke', '150 g revet gruyère eller ost', '20 g smør', '1 spsk mel', '2 dl mælk', 'sennep'],
 trin:['Lav en tyk sovs af smør, mel og mælk.', 'Smør brødet med sennep, og læg skinke og ost imellem.', 'Kom sovs og ost ovenpå.', 'Bag ved 220 grader i 10 min.']},
{id:'n24-es5-tortilla',kat:'Spanien',navn:'Tortilla española (spansk kartoffelomelet)',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['800 g kartofler', '1 løg', '6 æg', '1 dl olivenolie'],
 trin:['Skær kartofler og løg i tynde skiver, og kog dem bløde i olien ved svag varme.', 'Hæld olien fra, og vend kartoflerne i sammenpiskede æg.', 'Steg omeletten ved svag varme, til den er næsten fast.', 'Vend den med en tallerken, og steg den anden side.']},
{id:'n24-us5-chili-dog',kat:'USA',navn:'Hotdogs med chili og ost',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['8 pølser', '8 hotdogbrød', '300 g hakket oksekød', '1 dåse bønner i tomat', '1 tsk chili', '100 g revet cheddar', 'løg'],
 trin:['Steg kødet med chili, og rør bønnerne i.', 'Varm pølserne.', 'Læg pølserne i brødene.', 'Kom chili, ost og løg ovenpå.']},
{id:'n24-mx6-carnitas',kat:'Mexicansk & street food',navn:'Tacos med mørt svinekød (carnitas)',foto:'',tid:180,portioner:4,tags:[],
 ing:['1 kg svinenakke', '1 appelsin', '1 tsk spidskommen', '1 tsk oregano', '3 fed hvidløg', '12 små tortillas', 'rødløg', 'koriander', 'lime'],
 trin:['Gnid kødet med krydderierne, og læg det i en gryde med appelsinsaft og hvidløg.', 'Steg under låg ved 150 grader i 2½ time.', 'Pil kødet, og steg det sprødt på panden.', 'Servér i tortillas med løg, koriander og lime.']},
{id:'n24-me6-tabbouleh',kat:'Mellemøsten',navn:'Tabbouleh med kylling',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['100 g bulgur', '2 bundter persille', '1 bundt mynte', '4 tomater', '4 forårsløg', '2 citroner', '3 spsk olivenolie', '400 g kyllingebryst'],
 trin:['Læg bulguren i blød.', 'Hak urterne meget fint, og skær tomaterne i tern.', 'Vend det hele med citron og olie.', 'Steg kyllingen, og læg den ovenpå.']},
{id:'n24-ma4-pastilla',kat:'Marokko',navn:'Marokkansk kyllingetærte (pastilla)',foto:'',tid:75,portioner:4,tags:[],
 ing:['600 g kyllingelår uden ben', '1 løg', '1 tsk kanel', '1 tsk ingefær', '1 knivspids safran', '4 æg', '75 g mandler', '8 plader filodej', '50 g smør', 'flormelis'],
 trin:['Simr kyllingen med løg og krydderier i lidt vand i 30 min., og pil den.', 'Rør æggene i sovsen, til de stivner.', 'Læg smurte filoplader i en form, og kom kylling, æg og hakkede mandler i.', 'Luk med flere plader, bag ved 190 grader i 25 min., og drys kanel og flormelis over.']},
{id:'n24-de10-hindbaer-tiramisu',kat:'Kage & dessert',navn:'Hindbærtiramisu uden kaffe',foto:'',tid:20,portioner:4,tags:['vegetar'],
 ing:['250 g mascarpone', '2,5 dl piskefløde', '3 spsk sukker', '200 g savoiardi-kiks', '2 dl hindbærsaft', '300 g hindbær'],
 trin:['Pisk mascarpone, fløde og sukker.', 'Dyp kiksene i saften.', 'Læg kiks, creme og hindbær i lag.', 'Stil koldt i 3 timer.']}
]);
Object.assign(CA_PRIS,{"n24-dk10-kalvefrikasse": 44.0, "n24-dk10-kyllingefrikasse": 32.0, "n24-dk10-kartoffelsuppe": 14.0, "n24-dk10-bof-lindstrom": 28.0, "n24-dk10-torskerogn": 16.0, "n24-dk10-kaernemaelk": 14.0, "n24-kin5-appelsinkylling": 28.0, "n24-kin5-chop-suey": 24.0, "n24-kin5-peking-pandekager": 60.0, "n24-kin5-oksenudel": 34.0, "n24-it6-risotto-svamp": 26.0, "n24-in6-naan": 8.0, "n24-th6-pad-thai": 30.0, "n24-vi4-pho-bo": 40.0, "n24-ko4-kimchi-jjigae": 24.0, "n24-jp6-tonkatsu": 30.0, "n24-gr6-gyros": 32.0, "n24-fr5-croque": 18.0, "n24-es5-tortilla": 14.0, "n24-us5-chili-dog": 20.0, "n24-mx6-carnitas": 34.0, "n24-me6-tabbouleh": 26.0, "n24-ma4-pastilla": 32.0, "n24-de10-hindbaer-tiramisu": 30.0});
// Version 75
STD_OPSKRIFTER.push(...[
{id:'n24-dk11-kogt-hamburgerryg',kat:'Danske klassikere',navn:'Kogt hamburgerryg med grønlangkål',foto:'',tid:60,portioner:4,tags:[],
 ing:['1 kg hamburgerryg', '500 g grønkål', '30 g smør', '3 spsk mel', '5 dl mælk', 'muskat', '1 kg små kartofler', '50 g sukker'],
 trin:['Kog hamburgerryggen i vand i 45 min.', 'Kog grønkålen, og hak den fint.', 'Lav en hvid sovs, og vend kålen i med muskat.', 'Servér med brunede eller kogte kartofler.']},
{id:'n24-dk11-oksebryst',kat:'Danske klassikere',navn:'Saltet oksebryst med peberrodssovs',foto:'',tid:180,portioner:4,tags:[],
 ing:['1 kg saltet oksebryst', '1 løg', '2 gulerødder', '30 g smør', '3 spsk mel', '4 dl suppe fra kødet', '1 dl fløde', '3 spsk revet peberrod', '1 kg kartofler'],
 trin:['Kog oksebrystet med løg og gulerødder i 2½ time.', 'Lav en sovs af smør, mel, suppe og fløde.', 'Rør peberrod i.', 'Skær kødet i skiver, og servér med kartofler og sovs.']},
{id:'n24-dk11-leverpostej',kat:'Danske klassikere',navn:'Hjemmelavet leverpostej',foto:'',tid:90,portioner:4,tags:['billig'],
 ing:['500 g svinelever', '250 g spæk', '1 løg', '3 ansjoser', '50 g smør', '50 g mel', '4 dl mælk', '2 æg', 'allehånde', 'nelliker'],
 trin:['Hak lever, spæk, løg og ansjoser fint, eller blend det.', 'Lav en tyk sovs af smør, mel og mælk.', 'Rør det hele sammen med æg og krydderier.', 'Bag i en form i vandbad ved 175 grader i 1 time.']},
{id:'n24-dk11-rugbrodsmad',kat:'Danske klassikere',navn:'Smørrebrød med æg og rejer',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['8 skiver rugbrød', '4 kogte æg', '200 g rejer', '1 dl mayonnaise', 'salat', 'dild', 'citron'],
 trin:['Smør rugbrødet.', 'Læg salat og skiver af æg på.', 'Kom rejer og en klat mayonnaise ovenpå.', 'Pynt med dild og citron.']},
{id:'n24-dk11-kaalpudding',kat:'Danske klassikere',navn:'Kålpudding',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 hvidkål', '600 g hakket svinekød', '1 æg', '1 dl mælk', '2 spsk mel', '1 løg', '50 g smør', '1 kg kartofler', 'brun sovs'],
 trin:['Kog kålbladene bløde.', 'Rør farsen.', 'Læg kål og fars i lag i et smurt fad, og slut med kål.', 'Bag ved 180 grader i 1 time, og servér med kartofler og brun sovs.']},
{id:'n24-dk11-ollebrod',kat:'Danske klassikere',navn:'Øllebrød med flødeskum',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['300 g rugbrød', '5 dl hvidtøl', '5 dl vand', '50 g sukker', '1 citron', '2 dl piskefløde'],
 trin:['Læg rugbrødet i blød i vand og øl natten over.', 'Kog det op, og rør til det er jævnt.', 'Smag til med sukker og citron.', 'Servér med flødeskum.']},
{id:'n24-kin6-kylling-cashew',kat:'Kinesisk',navn:'Kinesisk kylling med cashewnødder og grønt',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['500 g kyllingebryst', '100 g cashewnødder', '1 peberfrugt', '1 squash', '1 løg', '3 spsk sojasovs', '2 spsk hoisinsovs', '1 tsk maizena', '300 g ris'],
 trin:['Steg kyllingen.', 'Tilsæt grøntsagerne, og steg 4 min.', 'Rør sovsene og maizena med lidt vand, og hæld det på.', 'Vend cashewnødderne i, og servér med ris.']},
{id:'n24-kin6-yangzhou',kat:'Kinesisk',navn:'Yangzhou-ris (kinesiske stegte ris med rejer)',foto:'',tid:20,portioner:4,tags:['hurtig'],
 ing:['500 g kogte ris (kolde)', '150 g rejer', '150 g skinke', '3 æg', '150 g ærter', '4 forårsløg', '3 spsk sojasovs'],
 trin:['Steg æggene som røræg, og tag dem af.', 'Steg rejer, skinke og ærter.', 'Kom risene i, og steg dem varme.', 'Vend æg, soja og forårsløg i.']},
{id:'n24-kin6-tofu-svamp',kat:'Kinesisk',navn:'Tofu med svampe i østerssovs',foto:'',tid:25,portioner:4,tags:['vegetar'],
 ing:['400 g tofu', '300 g svampe', '2 pak choi', '2 fed hvidløg', '3 spsk østerssovs eller vegetarisk østerssovs', '1 spsk sojasovs', '300 g ris'],
 trin:['Steg tofuen gylden.', 'Steg svampe og hvidløg.', 'Kom pak choi og sovsene i.', 'Vend tofuen i, og servér med ris.']},
{id:'n24-it7-penne-arrabbiata',kat:'Italien',navn:'Penne all\'arrabbiata',foto:'',tid:20,portioner:4,tags:['vegetar', 'billig', 'hurtig'],
 ing:['400 g penne', '2 dåser hakkede tomater', '3 fed hvidløg', '1 tsk chiliflager', '3 spsk olivenolie', 'persille'],
 trin:['Kog pastaen.', 'Steg hvidløg og chili i olien.', 'Tilsæt tomaterne, og kog 10 min.', 'Vend pastaen i, og drys persille over.']},
{id:'n24-it7-aglio-olio',kat:'Italien',navn:'Spaghetti aglio, olio e peperoncino',foto:'',tid:15,portioner:4,tags:['vegetar', 'billig', 'hurtig'],
 ing:['400 g spaghetti', '5 fed hvidløg', '1 chili', '1 dl olivenolie', 'persille', 'parmesan'],
 trin:['Kog pastaen.', 'Steg hvidløg og chili langsomt i olien.', 'Vend pastaen i med lidt pastavand.', 'Drys persille og parmesan over.']},
{id:'n24-it7-kylling-parm',kat:'Italien',navn:'Kylling parmigiana',foto:'',tid:45,portioner:4,tags:[],
 ing:['4 kyllingebryst', '1 æg', '1 dl rasp', '3 dl tomatsovs', '1 kugle mozzarella', '30 g parmesan', '300 g spaghetti', 'basilikum'],
 trin:['Bank kyllingen flad, og vend den i æg og rasp.', 'Steg den gylden.', 'Læg den i et fad med tomatsovs, mozzarella og parmesan.', 'Bag ved 220 grader i 15 min., og servér med spaghetti.']},
{id:'n24-in7-keema',kat:'Indien',navn:'Keema matar (hakket kød med ærter)',foto:'',tid:35,portioner:4,tags:['billig'],
 ing:['500 g hakket oksekød eller lam', '1 løg', '2 fed hvidløg', '1 stk ingefær', '2 tsk garam masala', '1 dåse hakkede tomater', '250 g ærter', '200 g ris'],
 trin:['Svits løg, hvidløg og ingefær.', 'Brun kødet, og rør krydderiet i.', 'Tilsæt tomat og ærter, og simr 15 min.', 'Servér med ris.']},
{id:'n24-th7-rejer-hvidlog',kat:'Thailand',navn:'Thai-rejer med hvidløg og peber',foto:'',tid:15,portioner:4,tags:['hurtig'],
 ing:['400 g rejer', '6 fed hvidløg', '1 tsk sort peber', '2 spsk østerssovs', '1 spsk fiskesovs', 'koriander', '200 g jasminris'],
 trin:['Kog risene.', 'Steg hvidløg og peber.', 'Kom rejerne i, og steg 2 min.', 'Smag til med sovsene, og drys koriander over.']},
{id:'n24-jp7-chicken-teriyaki',kat:'Japan',navn:'Kyllinge-teriyaki med ris og broccoli',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['600 g kyllingelår uden ben', '4 spsk sojasovs', '2 spsk honning', '2 spsk mirin eller eddike', '1 tsk ingefær', '1 broccoli', '200 g ris', 'sesamfrø'],
 trin:['Steg kyllingen gylden på skindsiden.', 'Hæld soja, honning, mirin og ingefær på, og kog ind.', 'Kog ris og broccoli.', 'Skær kyllingen i skiver, og drys sesam over.']},
{id:'n24-ko5-galbi',kat:'Korea',navn:'Koreanske spareribs (galbi)',foto:'',tid:60,portioner:4,tags:[],
 ing:['1 kg tyndskårne spareribs eller okseribben', '5 spsk sojasovs', '2 spsk sukker', '1 pære', '4 fed hvidløg', '1 spsk sesamolie', '200 g ris', 'salat'],
 trin:['Riv pæren, og rør med soja, sukker, hvidløg og sesamolie.', 'Mariner kødet i 1 time.', 'Grill eller steg det ved høj varme.', 'Servér med ris og salat.']},
{id:'n24-vi5-ca-kho',kat:'Vietnam',navn:'Karamelliseret laks i lerpotte-stil',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g laks', '3 spsk sukker', '3 spsk fiskesovs', '2 fed hvidløg', '1 chili', '1 dl vand', 'forårsløg', '200 g ris'],
 trin:['Smelt sukkeret til karamel.', 'Tilsæt fiskesovs, hvidløg, chili og vand.', 'Læg laksen i, og simr 10 min.', 'Drys forårsløg over, og servér med ris.']},
{id:'n24-gr7-kylling-oregano',kat:'Grækenland',navn:'Græsk kylling med citron, oregano og kartofler',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '1 kg kartofler', '2 citroner', '2 tsk oregano', '4 fed hvidløg', '1 dl bouillon', '3 spsk olivenolie'],
 trin:['Læg kylling og kartoffelbåde i et fad.', 'Hæld citron, oregano, hvidløg, bouillon og olie over.', 'Bag ved 200 grader i 50 min.', 'Servér med græsk salat.']},
{id:'n24-gr7-horiatiki',kat:'Grækenland',navn:'Græsk salat (horiatiki)',foto:'',tid:10,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['4 tomater', '1 agurk', '1 rødløg', '1 grøn peberfrugt', '100 g kalamataoliven', '200 g feta', 'oregano', '4 spsk olivenolie'],
 trin:['Skær grøntsagerne i grove stykker.', 'Læg oliven og fetaen ovenpå i et stort stykke.', 'Drys oregano over.', 'Dryp med olivenolie.']},
{id:'n24-fr6-kylling-estragon',kat:'Frankrig',navn:'Kyllinge-fricassé med estragon',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g kyllingelår uden ben', '250 g champignon', '1 løg', '2 dl fløde', '1 dl hvidvin eller bouillon', 'estragon', '300 g ris'],
 trin:['Brun kyllingen.', 'Steg svampe og løg.', 'Hæld vin og fløde ved, og simr 20 min.', 'Rør estragon i, og servér med ris.']},
{id:'n24-es6-pollo-ajillo',kat:'Spanien',navn:'Pollo al ajillo (hvidløgskylling)',foto:'',tid:40,portioner:4,tags:[],
 ing:['8 kyllingelår', '12 fed hvidløg', '1 dl hvidvin eller bouillon', '2 laurbærblade', 'persille', '3 spsk olivenolie', 'brød'],
 trin:['Brun lårene i olien.', 'Tilsæt hele hvidløgsfed og laurbær.', 'Hæld vinen ved, og simr under låg i 25 min.', 'Drys persille over, og servér med brød.']},
{id:'n24-us6-sloppy-joe',kat:'USA',navn:'Burgerboller med kødsovs (sloppy joes)',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['500 g hakket oksekød', '1 løg', '1 peberfrugt', '2 dl ketchup', '1 spsk sennep', '1 spsk worcestershiresovs', '4 burgerboller', 'coleslaw'],
 trin:['Brun kød, løg og peberfrugt.', 'Rør ketchup, sennep og worcestershire i.', 'Simr 10 min.', 'Kom kødet i bollerne, og servér med coleslaw.']},
{id:'n24-us6-honningkylling',kat:'USA',navn:'Kylling i ovn med honning og sennep',foto:'',tid:45,portioner:4,tags:[],
 ing:['8 kyllingelår', '3 spsk honning', '2 spsk dijonsennep', '1 spsk sojasovs', '2 fed hvidløg', '1 kg kartofler', 'grøntsager'],
 trin:['Rør honning, sennep, soja og hvidløg.', 'Pensl lårene.', 'Bag ved 200 grader i 40 min. med kartofler.', 'Servér med grøntsager.']},
{id:'n24-mx7-fajitas-okse',kat:'Mexicansk & street food',navn:'Fajitas med oksekød',foto:'',tid:30,portioner:4,tags:[],
 ing:['500 g oksekød i strimler', '2 peberfrugter', '1 løg', '2 tsk fajitakrydderi', '8 tortillas', 'guacamole', 'creme fraiche', 'salsa'],
 trin:['Steg kødet med krydderiet.', 'Tilsæt peberfrugt og løg, og steg 4 min.', 'Varm tortillaerne.', 'Servér med guacamole, creme fraiche og salsa.']},
{id:'n24-de11-lagkage',kat:'Bagning & kager',navn:'Fødselsdagslagkage med jordbær',foto:'',tid:90,portioner:4,tags:['vegetar'],
 ing:['4 æg', '200 g sukker', '100 g hvedemel', '100 g kartoffelmel', '1 tsk bagepulver', '5 dl piskefløde', '2,5 dl vaniljecreme', '500 g jordbær'],
 trin:['Pisk æg og sukker meget luftigt, og vend mel og bagepulver i.', 'Bag ved 180 grader i 30 min., og del bunden i 3.', 'Læg bunde i lag med creme, flødeskum og jordbær.', 'Pynt med flødeskum og jordbær.']},
{id:'n24-de11-boller',kat:'Bagning & kager',navn:'Bløde hvedeboller',foto:'',tid:120,portioner:4,tags:['vegetar'],
 ing:['50 g gær', '5 dl lunken mælk', '50 g smør', '1 spsk sukker', '2 tsk salt', '850 g hvedemel', '1 æg'],
 trin:['Rør gær ud i mælken, og tilsæt smør, sukker og salt.', 'Ælt melet i, og lad dejen hæve 1 time.', 'Form 20 boller, og lad dem efterhæve 20 min.', 'Pensl med æg, og bag ved 225 grader i 12 min.']},
{id:'n24-de11-citronmaane',kat:'Bagning & kager',navn:'Citronmåne (citronkage med glasur)',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['200 g smør', '200 g sukker', '4 æg', '200 g hvedemel', '1 tsk bagepulver', '2 citroner', '150 g flormelis'],
 trin:['Rør smør og sukker, og rør æggene i et ad gangen.', 'Rør mel, bagepulver og citronskal i.', 'Bag i en form ved 175 grader i 45 min.', 'Rør flormelis med citronsaft, og hæld glasuren over den kolde kage.']}
]);
Object.assign(CA_PRIS,{"n24-dk11-kogt-hamburgerryg": 34.0, "n24-dk11-oksebryst": 40.0, "n24-dk11-leverpostej": 18.0, "n24-dk11-rugbrodsmad": 30.0, "n24-dk11-kaalpudding": 24.0, "n24-dk11-ollebrod": 10.0, "n24-kin6-kylling-cashew": 32.0, "n24-kin6-yangzhou": 26.0, "n24-kin6-tofu-svamp": 18.0, "n24-it7-penne-arrabbiata": 12.0, "n24-it7-aglio-olio": 10.0, "n24-it7-kylling-parm": 32.0, "n24-in7-keema": 20.0, "n24-th7-rejer-hvidlog": 34.0, "n24-jp7-chicken-teriyaki": 28.0, "n24-ko5-galbi": 44.0, "n24-vi5-ca-kho": 44.0, "n24-gr7-kylling-oregano": 28.0, "n24-gr7-horiatiki": 20.0, "n24-fr6-kylling-estragon": 32.0, "n24-es6-pollo-ajillo": 26.0, "n24-us6-sloppy-joe": 22.0, "n24-us6-honningkylling": 28.0, "n24-mx7-fajitas-okse": 40.0, "n24-de11-lagkage": 40.0, "n24-de11-boller": 10.0, "n24-de11-citronmaane": 16.0});
// Version 76
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 77
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 78
STD_OPSKRIFTER.push(...[
{id:'n24-dk12-kalvesteg',kat:'Danske klassikere',navn:'Kalvesteg med flødesovs og ribsgelé',foto:'',tid:100,portioner:4,tags:[],
 ing:['1 kg kalvesteg', '30 g smør', '4 dl bouillon', '2 dl fløde', '2 spsk mel', '1 kg kartofler', 'ribsgelé', 'agurkesalat'],
 trin:['Brun stegen i smør.', 'Steg ved 160 grader til 60 grader i midten.', 'Lav sovs af skyen, bouillon og fløde.', 'Servér med kartofler, ribsgelé og agurkesalat.']},
{id:'n24-dk12-boller-selleri',kat:'Danske klassikere',navn:'Kødboller i selleri',foto:'',tid:75,portioner:4,tags:[],
 ing:['500 g hakket svinekød', '1 æg', '1 dl mælk', '2 spsk mel', '1 knoldselleri', '1 l bouillon', '30 g smør', '3 spsk mel til sovs', '1 dl fløde', '1 kg kartofler'],
 trin:['Kog sellerien i tern i bouillonen i 15 min.', 'Rør farsen, og kog små boller i bouillonen i 8 min.', 'Lav sovs af smør, mel, bouillon og fløde.', 'Kom boller og selleri i, og servér med kartofler.']},
{id:'n24-dk12-hakkebof-spejlaeg',kat:'Danske klassikere',navn:'Hakkebøf med spejlæg og rødbeder',foto:'',tid:25,portioner:4,tags:['hurtig'],
 ing:['500 g hakket oksekød', '4 æg', '30 g smør', '1 kg kartofler', 'rødbeder', 'brun sovs'],
 trin:['Form 4 bøffer, og steg dem.', 'Steg spejlæg.', 'Kog kartoflerne.', 'Læg ægget på bøffen, og servér med rødbeder og sovs.']},
{id:'n24-dk12-kogt-kylling',kat:'Danske klassikere',navn:'Kogt kylling med persillekartofler og agurkesalat',foto:'',tid:70,portioner:4,tags:[],
 ing:['1 hel kylling', '2 gulerødder', '1 porre', '1 kg nye kartofler', 'persille', '30 g smør', '1 agurk', '2 spsk eddike', '1 spsk sukker'],
 trin:['Kog kyllingen med grøntsagerne i 1 time.', 'Kog kartoflerne, og vend dem i smør og persille.', 'Snit agurken, og vend den i eddike og sukker.', 'Skær kyllingen ud, og servér det hele sammen.']},
{id:'n24-dk12-blomkaal-rejer',kat:'Danske klassikere',navn:'Hel blomkål med rejesovs',foto:'',tid:30,portioner:4,tags:[],
 ing:['1 blomkål', '200 g rejer', '30 g smør', '3 spsk mel', '4 dl mælk', '1 citron', 'dild', '800 g kartofler'],
 trin:['Kog blomkålen hel i 15 min.', 'Lav en hvid sovs, og smag til med citron.', 'Kom rejer og dild i sovsen.', 'Hæld sovsen over blomkålen, og servér med kartofler.']},
{id:'n24-dk12-rabarberkage',kat:'Bagning & kager',navn:'Rabarberkage med crumble',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['500 g rabarber', '150 g smør', '150 g sukker', '2 æg', '150 g hvedemel', '1 tsk bagepulver', 'crumble: 75 g mel, 50 g smør, 50 g sukker'],
 trin:['Rør smør og sukker, og rør æg, mel og bagepulver i.', 'Hæld dejen i en form, og læg rabarber i stykker ovenpå.', 'Smuldr crumble, og drys den over.', 'Bag ved 180 grader i 40 min.']},
{id:'n24-dk12-hindbaerroulade',kat:'Bagning & kager',navn:'Roulade med hindbær og flødeskum',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['3 æg', '100 g sukker', '50 g hvedemel', '50 g kartoffelmel', '1 tsk bagepulver', '2,5 dl piskefløde', '200 g hindbær', 'sukker'],
 trin:['Pisk æg og sukker luftigt, og vend mel og bagepulver i.', 'Bred dejen ud på bagepapir, og bag ved 225 grader i 6 min.', 'Vend den ud på sukkerdrysset papir, og lad den køle.', 'Fyld med flødeskum og hindbær, og rul den sammen.']},
{id:'n24-kin7-svin-sort-bonne',kat:'Kinesisk',navn:'Svinekød i sortbønnesovs',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g svinekød i strimler', '1 peberfrugt', '1 løg', '3 spsk sortbønnesovs', '1 spsk sojasovs', '1 tsk sukker', '300 g ris'],
 trin:['Steg kødet.', 'Tilsæt peberfrugt og løg.', 'Rør sortbønnesovs, soja og sukker i.', 'Servér med ris.']},
{id:'n24-kin7-sichuan-oksekod',kat:'Kinesisk',navn:'Krydret Sichuan-oksekød med selleri',foto:'',tid:25,portioner:4,tags:[],
 ing:['400 g oksekød i strimler', '3 stænger selleri', '1 gulerod', '6 tørrede chili', '1 tsk sichuanpeber', '3 spsk sojasovs', '1 tsk sukker', '300 g ris'],
 trin:['Steg kødet sprødt.', 'Tilsæt chili og sichuanpeber.', 'Kom selleri og gulerod i strimler i.', 'Smag til med soja og sukker.']},
{id:'n24-kin7-aeg-tomat',kat:'Kinesisk',navn:'Kinesisk æg og tomat',foto:'',tid:15,portioner:4,tags:['vegetar', 'billig', 'hurtig'],
 ing:['6 æg', '4 tomater', '2 forårsløg', '1 spsk sukker', '1 spsk sojasovs', '300 g ris'],
 trin:['Steg æggene som store røræg, og tag dem af.', 'Steg tomaterne i både, til de bliver bløde.', 'Tilsæt sukker og soja, og kom æggene tilbage.', 'Drys forårsløg over, og servér med ris.']},
{id:'n24-it8-kylling-marsala',kat:'Italien',navn:'Kylling i svampe-flødesovs (marsala-stil)',foto:'',tid:30,portioner:4,tags:[],
 ing:['4 kyllingebryst', '250 g champignon', '1 dl marsala eller bouillon', '2 dl fløde', '30 g smør', '400 g pasta'],
 trin:['Bank kyllingen flad, og steg den gylden.', 'Steg svampene i smør.', 'Hæld marsala og fløde ved, og kog ind.', 'Kom kyllingen tilbage, og servér med pasta.']},
{id:'n24-in8-saag-aloo',kat:'Indien',navn:'Saag aloo (spinat og kartofler)',foto:'',tid:30,portioner:4,tags:['vegetar', 'billig'],
 ing:['6 kartofler', '300 g spinat', '1 løg', '2 fed hvidløg', '1 tsk spidskommen', '1 tsk gurkemeje', '1 tsk garam masala'],
 trin:['Kog kartofler i tern i 8 min.', 'Svits løg, hvidløg og krydderier.', 'Kom kartofler og spinat i.', 'Steg til spinaten falder sammen.']},
{id:'n24-in8-fisk-goa',kat:'Indien',navn:'Goa-fiskekarry med kokos',foto:'',tid:30,portioner:4,tags:[],
 ing:['600 g hvid fisk', '1 løg', '2 fed hvidløg', '1 stk ingefær', '2 tsk karry', '1 tsk tamarind eller lime', '1 dåse kokosmælk', '2 tomater', '200 g ris'],
 trin:['Svits løg, hvidløg, ingefær og karry.', 'Tilsæt tomat og kokosmælk, og kog 5 min.', 'Læg fisken i, og simr 6 min.', 'Smag til med tamarind, og servér med ris.']},
{id:'n24-th8-panang',kat:'Thailand',navn:'Panang-karry med oksekød',foto:'',tid:30,portioner:4,tags:[],
 ing:['400 g oksekød i strimler', '2 spsk panang- eller rød karrypasta', '1 dåse kokosmælk', '2 spsk peanutbutter', '1 spsk fiskesovs', '1 tsk sukker', 'kaffirlimeblade', '300 g ris'],
 trin:['Varm karrypasta med lidt kokosmælk.', 'Rør resten af kokosmælken og peanutbutter i.', 'Kom kødet i, og simr 8 min.', 'Smag til med fiskesovs og sukker.']},
{id:'n24-jp8-sushi-bowl',kat:'Japan',navn:'Sushi-skål med laks og avocado',foto:'',tid:30,portioner:4,tags:[],
 ing:['300 g sushiris', '3 spsk riseddike', '1 spsk sukker', '300 g laks (sushikvalitet eller røget)', '1 avocado', '1 agurk', 'edamame', 'sojasovs', 'sesamfrø', 'nori'],
 trin:['Kog risene, og vend dem i eddike og sukker.', 'Skær laks, avocado og agurk i tern.', 'Fordel ris og fyld i skåle.', 'Drys sesam og nori over, og servér med soja.']},
{id:'n24-ko6-kylling-gochujang',kat:'Korea',navn:'Gochujang-kylling i ovn',foto:'',tid:45,portioner:4,tags:[],
 ing:['8 kyllingelår', '3 spsk gochujang', '2 spsk honning', '2 spsk sojasovs', '2 fed hvidløg', 'sesamfrø', '200 g ris', 'agurk'],
 trin:['Rør gochujang, honning, soja og hvidløg.', 'Vend kyllingen i, og læg den i et fad.', 'Bag ved 200 grader i 35 min.', 'Drys sesam over, og servér med ris og agurk.']},
{id:'n24-me7-kofta-yoghurt',kat:'Mellemøsten',navn:'Kofta med yoghurt og granatæble',foto:'',tid:35,portioner:4,tags:[],
 ing:['500 g hakket lam eller okse', '1 løg', '2 tsk spidskommen', '1 tsk kanel', 'persille', '2 dl græsk yoghurt', '1 granatæble', 'pitabrød'],
 trin:['Rør farsen med løg, krydderier og persille.', 'Form aflange kofta, og steg eller grill dem.', 'Rør yoghurten med salt.', 'Servér med yoghurt, granatæble og pita.']},
{id:'n24-ma5-kylling-couscous',kat:'Marokko',navn:'Marokkansk kylling med couscous og rosiner',foto:'',tid:40,portioner:4,tags:[],
 ing:['600 g kyllingebryst', '2 tsk ras el hanout', '1 løg', '1 dåse kikærter', '50 g rosiner', '250 g couscous', '4 dl bouillon', 'mynte', 'citron'],
 trin:['Krydr kyllingen, og steg den.', 'Svits løget, og tilsæt kikærter og rosiner.', 'Hæld kogende bouillon over couscousen, og lad den stå 5 min.', 'Vend det hele sammen med mynte og citron.']},
{id:'n24-fr7-dauphinois',kat:'Frankrig',navn:'Gratin dauphinois (franske flødekartofler)',foto:'',tid:75,portioner:4,tags:['vegetar'],
 ing:['1,2 kg kartofler', '3 dl fløde', '2 dl mælk', '2 fed hvidløg', 'muskat', '50 g revet gruyère eller ost'],
 trin:['Skær kartoflerne i tynde skiver.', 'Læg dem i et smurt fad.', 'Varm fløde, mælk, hvidløg og muskat, og hæld det over.', 'Drys ost på, og bag ved 180 grader i 1 time.']},
{id:'n24-fr7-moules',kat:'Frankrig',navn:'Moules frites (muslinger med pommes)',foto:'',tid:30,portioner:4,tags:[],
 ing:['2 kg muslinger', '2 skalotteløg', '2 fed hvidløg', '2 dl hvidvin eller bouillon', '1 dl fløde', 'persille', '800 g frosne pommes frites'],
 trin:['Bag pommes frites.', 'Svits løg og hvidløg.', 'Kom muslinger og vin i, og damp under låg til de åbner sig.', 'Rør fløde og persille i, og servér med pommes.']},
{id:'n24-es7-arroz-pollo',kat:'Spanien',navn:'Arroz con pollo (kylling og ris i én gryde)',foto:'',tid:50,portioner:4,tags:[],
 ing:['8 kyllingelår', '300 g ris', '1 løg', '1 peberfrugt', '2 fed hvidløg', '1 tsk paprika', '1 knivspids safran', '1 dåse hakkede tomater', '7 dl bouillon', '150 g ærter'],
 trin:['Brun kyllingen.', 'Svits løg, peberfrugt og hvidløg med paprika.', 'Rør ris, safran, tomat og bouillon i, og læg kyllingen ovenpå.', 'Kog under låg i 25 min., og tilsæt ærter de sidste 5 min.']},
{id:'n24-us7-cobb',kat:'USA',navn:'Amerikansk salat med kylling, bacon og æg (cobb)',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['2 kyllingebryst', '150 g bacon', '4 kogte æg', '1 avocado', '250 g cherrytomater', '1 hjertesalat', '75 g blåskimmelost', '3 spsk olie', '1 spsk eddike'],
 trin:['Steg kylling og bacon.', 'Skær alt i stykker.', 'Læg det i rækker på salaten.', 'Dryp med olie og eddike.']},
{id:'n24-us7-pot-roast',kat:'USA',navn:'Grydesteg med grøntsager',foto:'',tid:210,portioner:4,tags:[],
 ing:['1,2 kg oksebov', '4 gulerødder', '1 kg kartofler', '2 løg', '5 dl bouillon', '2 spsk tomatpuré', 'timian', '2 laurbærblade'],
 trin:['Brun kødet godt.', 'Læg grøntsagerne omkring, og hæld bouillon og puré ved.', 'Steg under låg ved 150 grader i 3 timer.', 'Skær kødet, og servér med grøntsagerne og skyen.']},
{id:'n24-mx8-pollo-mole',kat:'Mexicansk & street food',navn:'Kylling i chokolade-chilisovs (mole-stil)',foto:'',tid:60,portioner:4,tags:[],
 ing:['8 kyllingelår', '1 løg', '2 fed hvidløg', '2 tsk chili', '1 tsk spidskommen', '1 tsk kanel', '1 dåse hakkede tomater', '30 g mørk chokolade', '2 spsk peanutbutter', '3 dl bouillon', '200 g ris'],
 trin:['Brun kyllingen.', 'Svits løg, hvidløg og krydderier.', 'Tilsæt tomat, bouillon, chokolade og peanutbutter, og læg kyllingen i.', 'Simr 40 min., og servér med ris.']},
{id:'n24-gr8-giouvetsi',kat:'Grækenland',navn:'Giouvetsi (oksekød og orzo i ovn)',foto:'',tid:90,portioner:4,tags:[],
 ing:['600 g oksekød i tern', '1 løg', '1 dåse hakkede tomater', '1 tsk kanel', '250 g orzo', '6 dl bouillon', '50 g feta'],
 trin:['Brun kødet og løget.', 'Tilsæt tomat og kanel, og simr under låg i 45 min.', 'Rør orzo og bouillon i, og kom det i et fad.', 'Bag ved 180 grader i 25 min., og smuldr feta over.']},
{id:'n24-sl9-kyllingesuppe-asia',kat:'Slankemad',navn:'Klar asiatisk suppe med kylling og grønt',foto:'',tid:25,portioner:4,tags:['let'],
 ing:['1,2 l hønsebouillon', '300 g kyllingebryst', '1 stk ingefær', '2 spsk sojasovs', '1 pak choi', '100 g champignon', '1 gulerod', 'forårsløg', 'lime'],
 trin:['Kog bouillon med ingefær og soja.', 'Kom kylling i tynde skiver i, og kog 5 min.', 'Tilsæt grøntsagerne, og kog 3 min.', 'Smag til med lime, og drys forårsløg over.']},
{id:'n24-sl9-laks-spinat',kat:'Slankemad',navn:'Laks med spinat og cherrytomater på panden',foto:'',tid:20,portioner:4,tags:['let', 'hurtig'],
 ing:['500 g laks', '200 g spinat', '250 g cherrytomater', '2 fed hvidløg', '1 citron'],
 trin:['Steg laksen 4 min. på hver side, og tag den af.', 'Steg hvidløg og tomater.', 'Kom spinaten i, til den falder sammen.', 'Læg laksen ovenpå, og pres citron over.']},
{id:'n24-ve9-groentsagstaerte',kat:'Grønt & vegetar',navn:'Tærte med broccoli og feta',foto:'',tid:60,portioner:4,tags:['vegetar'],
 ing:['1 tærtebund', '1 broccoli', '100 g feta', '3 æg', '2 dl mælk', '50 g revet ost'],
 trin:['Kog broccolien kort.', 'Fordel den og fetaen i tærtebunden.', 'Pisk æg, mælk og ost, og hæld det over.', 'Bag ved 200 grader i 35 min.']},
{id:'n24-ve9-bonne-burger',kat:'Grønt & vegetar',navn:'Bønneburger med avocado',foto:'',tid:35,portioner:4,tags:['vegetar'],
 ing:['2 dåser sorte bønner', '1 dl havregryn', '1 æg', '1 tsk spidskommen', '1 rødløg', '4 burgerboller', '1 avocado', 'salat', 'tomat'],
 trin:['Mos bønnerne groft.', 'Rør havregryn, æg, spidskommen og hakket løg i.', 'Form 4 bøffer, og steg dem 4 min. på hver side.', 'Byg burgerne med avocado, salat og tomat.']}
]);
Object.assign(CA_PRIS,{"n24-dk12-kalvesteg": 70.0, "n24-dk12-boller-selleri": 26.0, "n24-dk12-hakkebof-spejlaeg": 28.0, "n24-dk12-kogt-kylling": 28.0, "n24-dk12-blomkaal-rejer": 30.0, "n24-dk12-rabarberkage": 18.0, "n24-dk12-hindbaerroulade": 22.0, "n24-kin7-svin-sort-bonne": 26.0, "n24-kin7-sichuan-oksekod": 36.0, "n24-kin7-aeg-tomat": 12.0, "n24-it8-kylling-marsala": 32.0, "n24-in8-saag-aloo": 12.0, "n24-in8-fisk-goa": 36.0, "n24-th8-panang": 40.0, "n24-jp8-sushi-bowl": 46.0, "n24-ko6-kylling-gochujang": 28.0, "n24-me7-kofta-yoghurt": 30.0, "n24-ma5-kylling-couscous": 28.0, "n24-fr7-dauphinois": 18.0, "n24-fr7-moules": 44.0, "n24-es7-arroz-pollo": 26.0, "n24-us7-cobb": 34.0, "n24-us7-pot-roast": 52.0, "n24-mx8-pollo-mole": 30.0, "n24-gr8-giouvetsi": 32.0, "n24-sl9-kyllingesuppe-asia": 22.0, "n24-sl9-laks-spinat": 44.0, "n24-ve9-groentsagstaerte": 20.0, "n24-ve9-bonne-burger": 20.0});
// Version 79
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 80
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 81
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 82
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 83
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 84
STD_OPSKRIFTER.push(...[
{id:'n24-nat-khichdi',kat:'Indien',navn:'Khichdi (ris og linser med krydderier)',foto:'',tid:35,portioner:4,tags:['vegetar', 'billig'],
 ing:['200 g basmatiris', '150 g gule eller røde linser', '1 løg', '2 fed hvidløg', '1 stk ingefær', '1 tsk spidskommen', '1 tsk gurkemeje', '30 g smør', '1,2 l vand', 'koriander', 'yoghurt'],
 trin:['Skyl ris og linser.', 'Svits løg, hvidløg, ingefær og spidskommen i smørret.', 'Tilsæt ris, linser, gurkemeje og vand, og kog under låg i 25 min., til det er grødet.', 'Smag til med salt, og servér med koriander og yoghurt.']},
{id:'n24-nat-kimchi',kat:'Korea',navn:'Hjemmelavet kimchi (syrnet kinakål)',foto:'',tid:60,portioner:4,tags:['vegetar', 'let'],
 ing:['1 kinakål', '3 spsk groft salt', '4 fed hvidløg', '1 stk ingefær', '2 spsk chiliflager (gochugaru)', '1 spsk fiskesovs eller sojasovs', '1 tsk sukker', '4 forårsløg', '1 gulerod'],
 trin:['Skær kålen i stykker, drys med salt, og lad den stå 2 timer. Skyl den, og lad den dryppe af.', 'Rør hvidløg, ingefær, chili, fiskesovs og sukker til en pasta.', 'Vend kål, forårsløg og gulerod i strimler i pastaen.', 'Kom det i et rent glas, lad det stå på køkkenbordet 1–2 døgn, og stil det derefter i køleskabet.']},
{id:'n24-nat-maki-sushi',kat:'Japan',navn:'Maki-sushi med laks og agurk',foto:'',tid:60,portioner:4,tags:[],
 ing:['300 g sushiris', '3 spsk riseddike', '1 spsk sukker', '1 tsk salt', '5 noriark', '200 g laks (sushikvalitet eller røget)', '1 agurk', '1 avocado', 'sojasovs', 'syltet ingefær', 'wasabi'],
 trin:['Kog risene, og vend dem i eddike, sukker og salt. Lad dem køle af.', 'Læg et noriark på en bambusmåtte, og fordel et tyndt lag ris.', 'Læg laks, agurk og avocado i strimler på, og rul stramt.', 'Skær rullerne i 8 stykker, og servér med soja, ingefær og wasabi.']},
{id:'n24-nat-pot-au-feu',kat:'Frankrig',navn:'Pot-au-feu (fransk kogt oksekød med grøntsager)',foto:'',tid:210,portioner:4,tags:[],
 ing:['1,2 kg oksebryst eller bov', '1 marvben', '4 gulerødder', '2 porrer', '1 knoldselleri', '4 kartofler', '1 løg', '2 laurbærblade', 'timian', 'dijonsennep', 'groft salt'],
 trin:['Læg kød og marvben i en stor gryde, dæk med koldt vand, og kog op. Skum af.', 'Kom løg, laurbær og timian i, og simr i 2½ time.', 'Tilsæt grøntsager og kartofler de sidste 40 min.', 'Servér bouillonen først og derefter kød og grøntsager med sennep og groft salt.']},
{id:'n24-nat-sauerbraten',kat:'Tyskland',navn:'Sauerbraten (syrlig tysk grydesteg)',foto:'',tid:240,portioner:4,tags:[],
 ing:['1,2 kg oksesteg (bov eller inderlår)', '3 dl rødvinseddike', '3 dl vand', '1 løg', '1 gulerod', '4 nelliker', '2 laurbærblade', '6 enebær', '50 g honningkager eller rosiner', '1 kg kartofler', 'rødkål'],
 trin:['Kog eddike, vand, løg, gulerod og krydderier, og lad lagen køle af. Læg kødet i, og lad det trække i køleskabet 2–3 døgn.', 'Tag kødet op, dup det tørt, og brun det.', 'Hæld halvdelen af lagen ved, og simr under låg i 2½ time.', 'Si skyen, jævn den med smuldrede honningkager, og servér med kartofler og rødkål.']},
{id:'n24-nat-asado',kat:'Argentina',navn:'Asado (argentinsk grillet kød med chimichurri)',foto:'',tid:90,portioner:4,tags:[],
 ing:['1 kg okseribben eller entrecote', '4 chorizopølser', 'groft salt', '1 bundt persille', '3 fed hvidløg', '1 tsk oregano', '1 chili', '3 spsk eddike', '1 dl olivenolie', 'salat'],
 trin:['Gnid kødet med groft salt.', 'Grill det langsomt over jævn varme – ribben ca. 1 time, entrecote 4 min. på hver side. Grill pølserne med.', 'Hak persille, hvidløg og chili, og rør med oregano, eddike og olie til chimichurri.', 'Skær kødet, og servér med chimichurri og salat.']},
{id:'n24-nat-doro-wat',kat:'Afrika',navn:'Doro wat (etiopisk kyllingegryde med æg)',foto:'',tid:90,portioner:4,tags:[],
 ing:['8 kyllingelår', '3 løg', '4 fed hvidløg', '1 stk ingefær', '3 spsk berbere eller 2 spsk paprika og 1 tsk chili', '2 spsk tomatpuré', '50 g smør', '4 dl bouillon', '4 kogte æg', 'fladbrød'],
 trin:['Hak løgene fint, og steg dem langsomt i en tør gryde i 20 min.', 'Tilsæt smør, hvidløg, ingefær, krydderi og puré.', 'Læg kyllingen i, hæld bouillonen ved, og simr 45 min.', 'Kom de pillede æg i de sidste 10 min., og servér med fladbrød.']}
]);
Object.assign(CA_PRIS,{"n24-nat-khichdi": 12.0, "n24-nat-kimchi": 20.0, "n24-nat-maki-sushi": 40.0, "n24-nat-pot-au-feu": 50.0, "n24-nat-sauerbraten": 48.0, "n24-nat-asado": 70.0, "n24-nat-doro-wat": 30.0});
// Version 85
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 86
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 87
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 88
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 89
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});

// Version 90: ca.-priser på de retter, der manglede (regnet ud fra ingredienserne)
Object.assign(CA_PRIS,{"w-sursoed": 28, "w-kungpao": 34, "w-cashew": 29, "w-broccolibeef": 34, "w-tofu": 14, "w-nasigoreng": 39, "w-krapao": 41, "w-mapo": 23, "w-kaal": 29, "w-ingefaer": 31, "w-rejer": 23, "w-teriyaki": 28, "s-minestrone": 18, "s-gulerodssuppe": 13, "s-blomkaalssuppe": 24, "s-chana": 20, "s-tabbouleh": 24, "s-hummus": 18, "s-overnight": 32, "s-torsk": 16, "s-linsesalat": 26, "s-byggotto": 26, "s-hvidkaalssalat": 28, "sm-jordbaer": 14, "sm-blaabaer": 18, "sm-groen": 18, "sm-mangolassi": 13, "sm-hindbaer": 8, "sm-peanut": 12, "sm-kakao": 17, "sm-tropisk": 10, "sm-kiwi": 15, "sm-skovbaer": 32, "sm-gulerod": 10, "b-amerikanske": 30, "b-banan": 29, "b-vafler": 35, "b-boller": 12, "b-bananbroed": 36, "b-kanelsnegle": 40, "b-muffins": 30, "b-brownies": 28, "b-havregrynskugler": 19, "b-gulerodskage": 43, "b-pizzasnegle": 16, "b-scones": 22, "b-cookies": 32, "b-klatkager": 28, "u-butterchicken": 50, "u-smash": 40, "u-nuggets": 56, "u-nachos": 36, "u-burrito": 39, "u-poke": 36, "u-hotdog": 36, "u-kebab": 45, "u-pariser": 37, "u-fajitas": 30, "u-sodkartofler": 18, "f-bananpandekager": 21, "f-smoerpasta": 16, "f-tomatpasta": 8, "f-ovnkartofler": 8, "f-aegris": 14, "f-ostetoast": 28, "f-osteomelet": 22, "f-tomatsuppe": 10, "f-bagtaeble": 22, "f-aegrugbroed": 23, "so-brun": 17, "so-hvid": 14, "so-persille": 18, "so-bearnaise": 8, "so-champignon": 24, "so-peber": 18, "so-karry": 28, "so-tomat": 12, "d-farsbroed": 46, "d-medister": 23, "d-labskovs": 48, "d-aebleflaesk": 19, "d-groenlangkaal": 36, "d-hvidkaal": 60, "d-frikasse": 49, "d-fiskefilet": 25, "d-stjerneskud": 47, "d-koldskaal": 19, "d-roedgroed": 18, "d-aeblekage": 37, "d-gullasch": 38, "d-kartoffelsuppe": 20, "d-hoensesalat": 46, "d-aeggesalat": 35, "d-makrelmad": 20, "d-kartoffelmad": 22, "d-fyldtpeber": 28, "d-koteletmos": 20, "d-toastaeg": 39, "w-ingefaersvin": 30, "w-groentris": 26, "w-peanutkylling": 29, "w-rejeris": 30, "w-mongolsk": 30, "w-sesam": 35, "w-loegokse": 30, "w-padseew": 32, "w-yakisoba": 30, "w-orange": 35, "w-boenner": 25, "w-ananas": 30, "k-and-i-roed-karry": 24, "k-asiatisk-salat-med-foraarsloeg": 14, "k-ayam-percik": 35, "k-baconrisotto": 22, "k-cevapcici": 27, "k-citronfromage": 21, "k-droemmekage": 28, "k-enchiladas-pulled-pork": 10, "k-general-tso-s-kylling": 49, "k-grillet-kyllingebryst": 30, "k-gulashsuppe": 41, "k-kikaertepandekage": 9, "k-kokosris": 8, "k-kylling-med-pesto-og-parmaskinke": 8, "k-kylling-i-karry-med-kokosmaelk": 39, "k-lammegryde": 20, "k-lasagne-fra-bunden": 48, "k-lynstegt-oksekoed-med-hvidloeg-og-peberf": 28, "k-mexicansk-bolognese": 37, "k-mongolian-beef-med-foraarsloeg": 24, "k-mormors-sild": 10, "k-oksekoed-i-strimler-med-roed-karry-og-ko": 21, "k-oksekoed-i-oesterssauce-med-champignon-o": 40, "k-oksekoed-med-sesamfroe": 34, "k-ovnbagt-pastaret-med-hakket-oksekoed": 50, "k-pasta-med-gorgonzola-og-bacon": 16, "k-pasta-med-oksekoed-i-strimler-i-floedeso": 45, "k-pasta-med-chorizo": 22, "k-pasta-med-salsiccia": 26, "k-pizza-napoli": 28, "k-risotto-med-svampe-og-parmesan": 36, "k-roastbeef": 9, "k-rosmarinkartofler": 12, "k-salat-med-rejer-og-avocado": 28, "k-shepherd-s-pie": 60, "k-kyllinge-og-majssuppe": 21, "k-speltbroed": 8, "k-spicy-rejer-i-hot-tomatsovs": 24, "k-teriyakikylling-i-wok": 31, "k-tomatsalsa": 8, "k-vandmelonsalat-med-feta-og-oliven": 9, "k-wraps-med-spicy-kylling": 54, "k-aeblemuffins-med-abrikoser": 31, "k-andesteg": 42, "k-barbecuesovs": 8, "k-bechamelsauce": 11, "k-brunede-kartofler": 17, "k-coq-au-vin": 8, "k-creme-brulee": 22, "k-culotte": 8, "k-fredsfisk-vegetarisk": 18, "k-spansk-kartoffeltortilla": 20, "k-kibinai": 23, "k-kylling-teriyaki": 11, "k-mac-and-cheese-med-bacon": 36, "k-pulled-pork": 9, "k-risotto-klassisk": 18, "k-rugbroed": 8, "k-roedbedeboeffer": 20, "k-roedkaal": 18, "k-surkaal-med-poelser-sauerkraut": 15, "k-joedekager": 34, "k-chili-con-carne-klassisk": 36, "d-krebinet": 48, "d-boeflindstroem": 36, "d-wienerschnitzel": 35, "d-roedspaette": 18, "d-hoensekoedsuppe": 19, "d-flaeskesteg": 54, "d-kartoffelsalat": 60, "d-risalamande": 22, "d-aebleskiver": 38, "d-leverpostej": 14, "d-rejemad": 28, "d-gullaschmos": 56, "d-oksesteg": 30, "d-kylling": 46, "d-torsksennep": 28, "d-stegtesild": 31, "d-hamburgerryg": 21, "d-hvidkaalssuppe": 18, "d-hindbaersnitter": 29, "d-klejner": 30, "d-pebernoedder": 31, "d-romkugler": 16, "d-bofsandwich": 42, "d-poelserkartoffelsalat": 32, "d-fastelavnsboller": 40, "d-snobroed": 8, "d-floedekartofler": 16, "d-kalvefrikasse": 32, "d-sammenkogt": 40, "d-paneretsvin": 41, "d-kartoffelpostej": 16, "d-kalvelever": 24, "d-fiskesuppe": 38, "d-aeblegroed": 20, "d-rabarbergroed": 10, "bg-franskbroed": 8, "bg-rundstykker": 28, "bg-boller": 28, "bg-teboller": 32, "bg-foccacia": 8, "bg-pita": 8, "bg-poelsehorn": 28, "bg-chokoladekage": 50, "bg-sandkage": 31, "bg-marmorkage": 38, "bg-citronkage": 34, "bg-chokomuffins": 42, "bg-aebletaerte": 38, "bg-rabarberkage": 31, "bg-cheesecake": 32, "bg-blondie": 29, "bg-havrekager": 30, "bg-finskbroed": 31, "bg-marengs": 8, "bg-kokosmakroner": 8, "bg-muslibarer": 24, "bg-knaekbroed": 10, "bg-hotdogbroed": 28, "bg-vandbakkelser": 30, "bg-fragilite": 24, "bg-noeddekage": 38, "d-lagkage": 16, "bg-banankage": 36, "bg-kanelstang": 44, "bg-grovboller": 14});
// Version 90
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 91
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 92
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 93
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 94
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 95
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 96
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 97
STD_OPSKRIFTER.push(...[
{id:'n24-sy-agurkesalat',kat:'Syltning',navn:'Klassisk dansk agurkesalat',foto:'',tid:15,portioner:4,tags:['vegetar', 'let', 'dansk'],
 ing:['1 agurk', '1 dl eddike (5 %)', '1 dl vand', '75 g sukker', '1 tsk salt', '½ tsk peber', 'dild eller persille'],
 trin:['Rør eddike, vand, sukker, salt og peber, til sukkeret er opløst.', 'Skær agurken i meget tynde skiver – brug et osteskær, et mandolinjern eller den fine side af rivejernet.', 'Kom skiverne i en skål, og hæld lagen over.', 'Lad agurkesalaten trække i køleskabet mindst 30 min. Drys dild over. Den holder 3–4 dage i køleskabet.']},
{id:'n24-sy-agurkesalat-let',kat:'Syltning',navn:'Agurkesalat med mindre sukker',foto:'',tid:15,portioner:4,tags:['vegetar', 'let', 'dansk'],
 ing:['1 agurk', '1 dl æblecidereddike', '1 dl vand', '1 spsk honning', '1 tsk salt', '1 rødløg', 'dild'],
 trin:['Rør eddike, vand, honning og salt.', 'Skær agurken og rødløget i tynde skiver.', 'Hæld lagen over, og vend dild i.', 'Lad den trække 30 min i køleskabet.']},
{id:'n24-sy-agurkesalat-hurtig',kat:'Syltning',navn:'Hurtig agurkesalat på 10 minutter',foto:'',tid:10,portioner:4,tags:['vegetar', 'let', 'hurtig', 'dansk'],
 ing:['1 agurk', '3 spsk eddike', '2 spsk sukker', '½ tsk salt', '2 spsk vand'],
 trin:['Skær agurken i tynde skiver, og drys med salt. Lad dem stå 5 min, og pres væden fra.', 'Rør eddike, sukker og vand, til sukkeret er opløst.', 'Vend agurkerne i lagen, og servér med det samme.']},
{id:'n24-sy-agurkesalat-flode',kat:'Syltning',navn:'Cremet agurkesalat med creme fraiche og dild',foto:'',tid:15,portioner:4,tags:['vegetar', 'dansk'],
 ing:['1 agurk', '1 dl creme fraiche', '1 spsk eddike', '1 tsk sukker', 'dild', 'salt', 'peber'],
 trin:['Skær agurken i tynde skiver, drys med lidt salt, og lad den stå 10 min. Pres væden fra.', 'Rør creme fraiche med eddike, sukker og hakket dild.', 'Vend agurken i, og smag til med salt og peber.']},
{id:'n24-sy-agurkesalat-asiatisk',kat:'Syltning',navn:'Asiatisk agurkesalat med sesam og chili',foto:'',tid:10,portioner:4,tags:['vegetar', 'let', 'hurtig'],
 ing:['1 agurk', '2 spsk riseddike', '1 spsk sojasovs', '1 tsk sukker', '1 tsk sesamolie', '1 fed hvidløg', 'chiliflager', '1 spsk sesamfrø'],
 trin:['Slå agurken let med en grydeske, og skær den i stykker.', 'Rør eddike, soja, sukker, sesamolie og revet hvidløg.', 'Vend agurken i dressingen.', 'Drys sesam og chili over.']},
{id:'n24-sy-rodbeder',kat:'Syltning',navn:'Syltede rødbeder',foto:'',tid:90,portioner:4,tags:['vegetar', 'dansk'],
 ing:['1 kg rødbeder', '5 dl eddike (5 %)', '2,5 dl vand', '250 g sukker', '1 tsk salt', '6 nelliker', '1 kanelstang', '2 laurbærblade'],
 trin:['Kog rødbederne med skræl i 40–60 min, til en kniv glider let ind. Skyl dem i koldt vand, og pil skrællen af.', 'Skær dem i skiver eller både.', 'Kog eddike, vand, sukker, salt og krydderier op.', 'Kom rødbederne i rene, skoldede glas, hæld den kogende lage over, og luk glassene med det samme. Holder 3–6 måneder køligt og mørkt – i køleskabet efter åbning.']},
{id:'n24-sy-asier',kat:'Syltning',navn:'Asier (syltede agurker på dansk vis)',foto:'',tid:60,portioner:4,tags:['vegetar', 'dansk'],
 ing:['2 store asieagurker eller 2 almindelige agurker', '3 spsk groft salt', '5 dl eddike', '2,5 dl vand', '300 g sukker', '1 spsk sennepsfrø', 'dild', '1 skalotteløg'],
 trin:['Skræl agurkerne, flæk dem på langs, og skrab kernerne ud med en ske. Skær dem i stykker.', 'Drys med salt, og lad dem trække natten over i køleskabet. Skyl og dup dem tørre.', 'Kog eddike, vand, sukker og sennepsfrø op.', 'Kom agurker, dild og løg i rene, skoldede glas, hæld den kogende lage over, og luk. Klar efter 1 uge.']},
{id:'n24-sy-cornichoner',kat:'Syltning',navn:'Syltede små agurker (cornichoner)',foto:'',tid:40,portioner:4,tags:['vegetar'],
 ing:['500 g små agurker', '4 dl eddike', '4 dl vand', '2 spsk salt', '2 spsk sukker', '2 fed hvidløg', '1 tsk sennepsfrø', '1 tsk peberkorn', 'dild'],
 trin:['Skyl agurkerne, og prik dem et par gange med en gaffel.', 'Kog eddike, vand, salt og sukker op.', 'Kom agurker, hvidløg, krydderier og dild i rene, skoldede glas.', 'Hæld den kogende lage over, og luk glassene. Klar efter 1–2 uger.']},
{id:'n24-sy-rodlog',kat:'Syltning',navn:'Hurtigt syltede rødløg',foto:'',tid:15,portioner:4,tags:['vegetar', 'let'],
 ing:['2 rødløg', '1 dl eddike', '1 dl vand', '2 spsk sukker', '1 tsk salt'],
 trin:['Skær løgene i tynde ringe, og kom dem i et rent glas.', 'Varm eddike, vand, sukker og salt, til det er opløst.', 'Hæld lagen over løgene, og luk glasset.', 'Klar efter 1 time i køleskabet. Holder 2 uger i køleskabet. Godt til burgere, tacos og salater.']},
{id:'n24-sy-graeskar',kat:'Syltning',navn:'Syltede græskar',foto:'',tid:60,portioner:4,tags:['vegetar', 'dansk'],
 ing:['1 kg græskar', '5 dl eddike', '2,5 dl vand', '400 g sukker', '1 stk ingefær', '1 kanelstang', '5 nelliker'],
 trin:['Skræl græskarret, fjern kernerne, og skær det i tern.', 'Kog eddike, vand, sukker og krydderier op.', 'Kom græskarret i, og kog det i 10–15 min, til det er klart, men ikke mosset.', 'Kom det i rene, skoldede glas med lagen, og luk. Holder flere måneder køligt.']},
{id:'n24-sy-rodkaal',kat:'Syltning',navn:'Syltet rødkål på glas',foto:'',tid:120,portioner:4,tags:['vegetar', 'dansk'],
 ing:['1 rødkål', '3 dl eddike', '2 dl ribssaft', '200 g sukker', '1 tsk salt', '1 kanelstang', '5 nelliker', '50 g smør'],
 trin:['Snit rødkålen fint.', 'Kog kålen med smør, eddike, saft, sukker og krydderier under låg i 1½ time. Rør en gang imellem.', 'Smag til med sukker og eddike.', 'Kom den varme rødkål i rene, skoldede glas, og luk. Holder 2–3 måneder køligt – eller frys den i portioner.']},
{id:'n24-sy-blommer',kat:'Syltning',navn:'Syltede blommer til julemaden',foto:'',tid:40,portioner:4,tags:['vegetar', 'dansk'],
 ing:['1 kg blommer', '4 dl eddike', '2 dl vand', '400 g sukker', '1 kanelstang', '5 nelliker', '1 stjerneanis'],
 trin:['Prik blommerne med en nål.', 'Kog eddike, vand, sukker og krydderier op.', 'Kom blommerne i, og kog dem forsigtigt i 3–4 min, så de ikke går i stykker.', 'Kom dem i rene, skoldede glas, hæld lagen over, og luk.']},
{id:'n24-sy-gulerodder',kat:'Syltning',navn:'Syltede gulerødder med ingefær',foto:'',tid:30,portioner:4,tags:['vegetar', 'let'],
 ing:['500 g gulerødder', '3 dl eddike', '2 dl vand', '3 spsk sukker', '1 tsk salt', '1 stk ingefær', '1 fed hvidløg'],
 trin:['Skræl gulerødderne, og skær dem i tynde stave.', 'Kog eddike, vand, sukker og salt op.', 'Kom gulerødder, ingefær og hvidløg i et rent glas, og hæld den varme lage over.', 'Klar efter 1 døgn i køleskabet. Holder 3–4 uger.']},
{id:'n24-sy-blomkaal',kat:'Syltning',navn:'Syltet blomkål med karry (piccalilli-stil)',foto:'',tid:45,portioner:4,tags:['vegetar'],
 ing:['1 blomkål', '1 løg', '4 dl eddike', '2 dl vand', '150 g sukker', '1 spsk karry', '1 tsk gurkemeje', '1 tsk sennepsfrø'],
 trin:['Skær blomkålen i små buketter og løget i skiver.', 'Kog eddike, vand, sukker og krydderier op.', 'Kom blomkål og løg i, og kog 3 min.', 'Kom det i rene, skoldede glas med lagen, og luk.']},
{id:'n24-sy-chili',kat:'Syltning',navn:'Syltede jalapeños og chili',foto:'',tid:20,portioner:4,tags:['vegetar'],
 ing:['10 jalapeños eller grønne chili', '2 dl eddike', '2 dl vand', '1 spsk sukker', '1 tsk salt', '2 fed hvidløg'],
 trin:['Skær chilierne i skiver – brug gerne handsker.', 'Kog eddike, vand, sukker og salt op.', 'Kom chili og hvidløg i et rent glas, og hæld lagen over.', 'Luk glasset. Klar efter 1 dag i køleskabet.']},
{id:'n24-sy-agurkerelish',kat:'Syltning',navn:'Agurkerelish til hotdogs',foto:'',tid:40,portioner:4,tags:['vegetar', 'dansk'],
 ing:['2 agurker', '1 løg', '1 peberfrugt', '2 tsk salt', '2 dl eddike', '150 g sukker', '1 tsk sennepsfrø', '1 tsk gurkemeje'],
 trin:['Riv agurk, løg og peberfrugt groft, og bland med salt. Lad det stå 1 time, og pres væden fra.', 'Kog eddike, sukker og krydderier op.', 'Kom grøntsagerne i, og kog 10 min.', 'Kom det i rene, skoldede glas, og luk.']},
{id:'n24-sy-asiatisk-pickle',kat:'Syltning',navn:'Asiatisk pickle med radiser og agurk',foto:'',tid:20,portioner:4,tags:['vegetar', 'let'],
 ing:['1 bundt radiser', '½ agurk', '1 gulerod', '1,5 dl riseddike', '1 dl vand', '2 spsk sukker', '1 tsk salt'],
 trin:['Skær grøntsagerne i tynde skiver eller stave.', 'Varm eddike, vand, sukker og salt, til det er opløst.', 'Kom grøntsagerne i et glas, og hæld lagen over.', 'Klar efter 1 time i køleskabet.']},
{id:'n24-sy-citron',kat:'Syltning',navn:'Saltede citroner (marokkansk)',foto:'',tid:20,portioner:4,tags:['vegetar'],
 ing:['6 økologiske citroner', '6 spsk groft salt', 'saft af 3 ekstra citroner'],
 trin:['Skær citronerne i kryds næsten igennem, så de hænger sammen i bunden.', 'Fyld salt ind i snittene.', 'Pres dem tæt ned i et rent glas, og hæld citronsaft over, så de er dækket.', 'Luk glasset, og lad det stå køligt i 4 uger. Vend glasset en gang imellem. Brug skallen i tagines og salater.']}
]);
Object.assign(CA_PRIS,{"n24-sy-agurkesalat": 8.0, "n24-sy-agurkesalat-let": 6.0, "n24-sy-agurkesalat-hurtig": 6.0, "n24-sy-agurkesalat-flode": 10.0, "n24-sy-agurkesalat-asiatisk": 8.0, "n24-sy-rodbeder": 14.0, "n24-sy-asier": 16.0, "n24-sy-cornichoner": 14.0, "n24-sy-rodlog": 6.0, "n24-sy-graeskar": 16.0, "n24-sy-rodkaal": 16.0, "n24-sy-blommer": 14.0, "n24-sy-gulerodder": 8.0, "n24-sy-blomkaal": 14.0, "n24-sy-chili": 8.0, "n24-sy-agurkerelish": 10.0, "n24-sy-asiatisk-pickle": 8.0, "n24-sy-citron": 10.0});
// Version 98
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 99
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 100
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 101
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 102
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 103
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 104
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 105
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 106
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 107
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 108
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 109
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 110
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 111
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 112
STD_OPSKRIFTER.push(...[
{id:'n24-lv-it-cannoli-glas',kat:'Italien',navn:'Cannoli-creme i glas med chokolade og pistacie',foto:'fotos/retter/v40/trifli.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g ricotta', '3 spsk flormelis', '1 tsk vaniljesukker', '1 appelsin (revet skal)', '50 g mørk chokolade', '30 g pistacienødder', '4 tørre kiks'],
 trin:['Pisk ricotta, flormelis, vaniljesukker og appelsinskal glat.', 'Hak chokolade og pistacienødder.', 'Smuldr kiksene i bunden af 4 glas.', 'Fordel cremen over, og drys med chokolade og pistacie. Stil det koldt i 30 min.']},
{id:'n24-lv-it-affogato',kat:'Italien',navn:'Affogato – vaniljeis med varm espresso',foto:'fotos/retter/v40/chokomousse.jpg',tid:5,portioner:4,tags:['dessert', 'vegetar'],
 ing:['8 kugler vaniljeis', '4 små kopper stærk kaffe (espresso)', '20 g mørk chokolade'],
 trin:['Brygg kaffen, så den er rygende varm.', 'Læg 2 kugler is i hvert glas.', 'Hæld kaffen over lige før servering.', 'Riv lidt chokolade over.']},
{id:'n24-lv-it-zabaglione',kat:'Italien',navn:'Zabaglione med bær',foto:'fotos/retter/v40/trifli.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 æggeblommer', '4 spsk sukker', '1 dl hvidvin eller æblemost', '250 g bær'],
 trin:['Pisk æggeblommer og sukker lyst i en skål.', 'Sæt skålen over en gryde med simrende vand, og pisk vinen i lidt ad gangen.', 'Pisk i 6–8 min., til cremen er tyk og skummende.', 'Hæld cremen over bærrene, og servér med det samme.']},
{id:'n24-lv-it-semifreddo',kat:'Italien',navn:'Semifreddo med citron',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['3 æg', '100 g sukker', '2,5 dl piskefløde', '2 citroner (skal og saft)'],
 trin:['Pisk æggeblommer og halvdelen af sukkeret lyst. Rør citronskal og saft i.', 'Pisk fløden let. Pisk hviderne stive med resten af sukkeret.', 'Vend fløde og hvider forsigtigt i æggecremen.', 'Hæld det i en form med film, og frys i mindst 5 timer. Tag den ud 10 min. før servering.']},
{id:'n24-lv-kin-kokosbudding',kat:'Kinesisk',navn:'Mangobudding (kinesisk mangopudding)',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 modne mangoer', '1 dl sukker', '4 blade husblas', '2 dl kokosmælk', '1 dl piskefløde'],
 trin:['Udblød husblassen i koldt vand i 5 min.', 'Blend mangokødet glat.', 'Varm sukker og 1 dl vand, og smelt husblassen i det.', 'Rør mango, kokosmælk og fløde i, og hæld i 4 skåle. Stil det koldt i 3 timer.']},
{id:'n24-lv-kin-sesamkugler',kat:'Kinesisk',navn:'Sesamkugler med rød bønnepasta',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:40,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g klæbrisris-mel (glutinøst rismel)', '60 g sukker', '1,5 dl varmt vand', '150 g rød bønnepasta', '50 g sesamfrø', 'olie til fritering'],
 trin:['Rør rismel, sukker og vand til en blød dej.', 'Del dejen i 16 stykker, tryk dem flade, og læg en lille klat bønnepasta i hver. Rul dem til kugler.', 'Rul kuglerne i lidt vand og derefter i sesamfrø.', 'Frituer dem i olie ved ca. 160 grader i 6–8 min., til de er gyldne og puster sig op.']},
{id:'n24-lv-kin-aeggetaerter',kat:'Kinesisk',navn:'Kinesiske æggetærter',foto:'fotos/retter/v9/bg-aebletaerte.jpg',tid:40,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 rulle butterdej', '3 æg', '70 g sukker', '1,5 dl mælk', '1 dl vand', '1 tsk vaniljesukker'],
 trin:['Tænd ovnen på 200 grader.', 'Skær runde stykker af butterdejen, og tryk dem ned i en muffinform.', 'Varm vand og sukker, til sukkeret er smeltet. Lad det køle lidt, og pisk æg, mælk og vanilje i.', 'Si cremen i formene, og bag i 20 min., til cremen lige er stivnet.']},
{id:'n24-lv-kin-frugt-sirup',kat:'Kinesisk',navn:'Kandiserede æbler og bananer (ba si)',foto:'fotos/retter/aeblecrumble.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 æbler', '2 bananer', '1 dl majsstivelse', '1 æg', '150 g sukker', '1 spsk sesamfrø', 'olie til stegning'],
 trin:['Skær frugten i mundrette stykker.', 'Vend dem i æg og derefter majsstivelse, og steg dem gyldne i olie.', 'Smelt sukkeret på en pande til lys karamel, og vend frugten i. Drys med sesam.', 'Dyp stykkerne i koldt vand lige før de spises, så karamellen bliver sprød.']},
{id:'n24-lv-kin-sod-suppe',kat:'Kinesisk',navn:'Sød suppe med kokos, tapioka og mango',foto:'fotos/retter/v7/k-kokosris.jpg',tid:25,portioner:4,tags:['dessert', 'vegetar'],
 ing:['60 g små tapiokaperler', '4 dl kokosmælk', '1 dl mælk', '4 spsk sukker', '1 mango'],
 trin:['Kog tapiokaperlerne i rigeligt vand i 15 min., til de er klare. Skyl dem i koldt vand.', 'Varm kokosmælk, mælk og sukker.', 'Rør perlerne i, og stil det koldt.', 'Servér med mango i tern.']},
{id:'n24-lv-kin-maaneskage',kat:'Kinesisk',navn:'Små måneskager med bønnepasta',foto:'fotos/retter/v9/bg-noeddekage.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g hvedemel', '80 g sirup', '50 g olie', '1/2 tsk natron', '300 g rød bønnepasta', '1 æggeblomme'],
 trin:['Rør mel, sirup, olie og natron til en blød dej. Lad den hvile 30 min.', 'Del dej og bønnepasta i 12 stykker. Pak pastaen ind i dejen.', 'Tryk kagerne flade i en form eller med hånden.', 'Pensl med æggeblomme, og bag ved 180 grader i 15 min.']},
{id:'n24-lv-ind-gulab',kat:'Indien',navn:'Gulab jamun – små kugler i sukkersirup',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['100 g mælkepulver', '3 spsk hvedemel', '1/2 tsk bagepulver', '2 spsk smør', '4 spsk mælk', '200 g sukker', '4 kardemommekapsler', 'olie til fritering'],
 trin:['Kog sukker, 3 dl vand og knuste kardemommer i 5 min. til en sirup.', 'Rør mælkepulver, mel, bagepulver, smør og mælk til en blød dej. Form 16 små kugler.', 'Steg kuglerne langsomt i olie ved lav varme, til de er mørkebrune.', 'Læg dem i den lune sirup i mindst 1 time.']},
{id:'n24-lv-ind-kheer',kat:'Indien',navn:'Kheer – indisk risdessert med kardemomme',foto:'fotos/retter/risengrod.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['75 g grødris', '1 l mælk', '75 g sukker', '4 kardemommekapsler', '30 g mandler', '30 g rosiner'],
 trin:['Kog risene i mælken ved lav varme i 35–40 min. Rør tit.', 'Rør sukker og knuste kardemommer i.', 'Rør hakkede mandler og rosiner i.', 'Servér lun eller kold.']},
{id:'n24-lv-ind-mango-lassi-is',kat:'Indien',navn:'Kulfi – indisk is med mango og pistacie',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 dåse kondenseret mælk', '2,5 dl piskefløde', '2 mangoer', '1 tsk stødt kardemomme', '30 g pistacienødder'],
 trin:['Blend mangokødet.', 'Pisk fløden let, og rør kondenseret mælk, mango og kardemomme i.', 'Hæld det i små forme eller glas, og drys med hakkede pistacie.', 'Frys i mindst 6 timer.']},
{id:'n24-lv-ind-gajar-halwa',kat:'Indien',navn:'Gajar halwa – gulerodsdessert',foto:'fotos/retter/v4/b-gulerodskage.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['600 g gulerødder', '7 dl mælk', '100 g sukker', '3 spsk smør', '1 tsk stødt kardemomme', '30 g cashewnødder'],
 trin:['Riv gulerødderne fint.', 'Kog dem i mælken ved middel varme i 30 min., til mælken næsten er kogt ind. Rør tit.', 'Rør sukker, smør og kardemomme i, og kog 10 min. mere.', 'Pynt med ristede cashewnødder.']},
{id:'n24-lv-ind-shrikhand',kat:'Indien',navn:'Shrikhand – sød yoghurt med safran',foto:'fotos/retter/v40/frugtsalat.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 kg græsk yoghurt', '80 g flormelis', '1 knsp safran', '1 spsk mælk', '1 tsk stødt kardemomme', '30 g pistacienødder'],
 trin:['Varm mælken, og læg safran i den.', 'Rør yoghurt, flormelis, kardemomme og safranmælk sammen.', 'Stil det koldt i 1 time.', 'Drys med hakkede pistacienødder.']},
{id:'n24-lv-ind-ladoo',kat:'Indien',navn:'Kokos-ladoo – kokoskugler',foto:'fotos/retter/v9/bg-kokosmakroner.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g kokosmel', '1 dåse kondenseret mælk', '1 tsk stødt kardemomme', '2 spsk smør'],
 trin:['Smelt smørret i en gryde, og rist 150 g kokosmel let.', 'Rør kondenseret mælk og kardemomme i, og rør, til massen slipper gryden.', 'Lad den køle lidt, og rul 20 små kugler.', 'Rul dem i resten af kokosmelet.']},
{id:'n24-lv-th-kluay',kat:'Thailand',navn:'Bananer i kokosmælk (kluay buat chee)',foto:'fotos/retter/v7/k-kokosris.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 bananer', '4 dl kokosmælk', '3 spsk sukker', '1 knsp salt', '1 spsk sesamfrø'],
 trin:['Skær bananerne i stykker.', 'Varm kokosmælk, sukker og salt.', 'Kom bananerne i, og lad dem simre 5 min.', 'Servér lunt med ristede sesamfrø.']},
{id:'n24-lv-th-tapioka',kat:'Thailand',navn:'Tapioka med kokos og majs',foto:'fotos/retter/v7/k-kokosris.jpg',tid:25,portioner:4,tags:['dessert', 'vegetar'],
 ing:['80 g små tapiokaperler', '4 dl kokosmælk', '4 spsk sukker', '1 dåse majs', '1 knsp salt'],
 trin:['Kog perlerne i vand i 15 min., til de er klare.', 'Hæld vandet fra, og kom kokosmælk, sukker og salt i.', 'Rør majsene i, og varm det.', 'Servér lunt eller koldt.']},
{id:'n24-lv-th-kokosis',kat:'Thailand',navn:'Kokosis med jordnødder',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 dåser kokosmælk', '1 dåse kondenseret mælk', '1 knsp salt', '50 g saltede jordnødder'],
 trin:['Pisk kokosmælk, kondenseret mælk og salt sammen.', 'Hæld det i en bøtte, og frys det. Rør rundt hver halve time de første 3 timer.', 'Servér med hakkede jordnødder.']},
{id:'n24-lv-th-mango-dessert',kat:'Thailand',navn:'Mango med lime og kokoscreme',foto:'fotos/retter/v40/frugtsalat.jpg',tid:10,portioner:4,tags:['dessert', 'vegetar'],
 ing:['3 mangoer', '1 lime', '2 dl kokosmælk (den tykke del)', '2 spsk sukker', '1 spsk ristet kokos'],
 trin:['Skær mangoen i både.', 'Rør den tykke kokosmælk med sukker.', 'Pres lime over mangoen.', 'Hæld kokoscremen over, og drys med ristet kokos.']},
{id:'n24-lv-th-graeskar',kat:'Thailand',navn:'Græskar i kokosmælk',foto:'fotos/retter/v7/k-kokosris.jpg',tid:25,portioner:4,tags:['dessert', 'vegetar'],
 ing:['500 g butternut-græskar', '4 dl kokosmælk', '4 spsk brun farin', '1 knsp salt'],
 trin:['Skræl græskarret, og skær det i små tern.', 'Kog kokosmælk, farin og salt op.', 'Kom græskarret i, og lad det simre 12 min., til det er mørt.', 'Servér lunt.']},
{id:'n24-lv-jp-dorayaki',kat:'Japan',navn:'Dorayaki – små pandekager med bønnepasta',foto:'fotos/retter/pandekager.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 æg', '60 g sukker', '1 spsk honning', '120 g hvedemel', '1 tsk bagepulver', '1 dl mælk', '250 g rød bønnepasta'],
 trin:['Pisk æg, sukker og honning lyst. Rør mel, bagepulver og mælk i.', 'Bag små, tykke pandekager på en tør pande ved lav varme.', 'Smør bønnepasta på halvdelen.', 'Læg en pandekage på hver, så de bliver som små sandwich.']},
{id:'n24-lv-jp-matcha-pannacotta',kat:'Japan',navn:'Matcha-budding med fløde',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 blade husblas', '4 dl mælk', '1 dl piskefløde', '60 g sukker', '2 tsk matcha-te'],
 trin:['Udblød husblassen i koldt vand.', 'Pisk matcha ud i lidt varm mælk, så der ikke er klumper.', 'Varm resten af mælken, fløden og sukkeret, og smelt husblassen i det. Rør matcha i.', 'Hæld i 4 glas, og stil det koldt i 3 timer.']},
{id:'n24-lv-jp-mochi',kat:'Japan',navn:'Mochi med jordbær',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g klæbrisris-mel (glutinøst rismel)', '50 g sukker', '1,8 dl vand', '150 g rød bønnepasta', '8 jordbær', 'majsstivelse'],
 trin:['Rør rismel, sukker og vand glat i en skål.', 'Kog det i mikroovnen 1 min. ad gangen, og rør imellem, til dejen er sej og blank (ca. 3 min.).', 'Pak jordbærrene ind i bønnepasta.', 'Drys bordet med majsstivelse, del dejen i 8, og pak et jordbær ind i hver.']},
{id:'n24-lv-jp-cheesecake',kat:'Japan',navn:'Japansk luftig cheesecake',foto:'fotos/retter/v9/bg-cheesecake.jpg',tid:80,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g flødeost', '50 g smør', '1 dl mælk', '4 æg', '100 g sukker', '60 g hvedemel', '1 citron (saft)'],
 trin:['Tænd ovnen på 160 grader. Smelt flødeost, smør og mælk sammen.', 'Rør æggeblommer, mel og citronsaft i.', 'Pisk hviderne stive med sukkeret, og vend dem forsigtigt i.', 'Bag kagen i en form i et vandbad i 60 min.']},
{id:'n24-lv-jp-sesamis',kat:'Japan',navn:'Sort sesamis',foto:'fotos/retter/v40/chokomousse.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['50 g sort sesampasta (eller tahin)', '1 dåse kondenseret mælk', '3 dl piskefløde', '1 spsk sesamfrø'],
 trin:['Pisk fløden let.', 'Rør sesampasta og kondenseret mælk sammen, og vend fløden i.', 'Frys det i mindst 6 timer.', 'Drys med ristede sesamfrø.']},
{id:'n24-lv-ko-hotteok',kat:'Korea',navn:'Hotteok – søde pandekager med kanel og nødder',foto:'fotos/retter/pandekager.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g hvedemel', '1 tsk tørgær', '1 spsk sukker', '1,8 dl lunken mælk', '80 g brun farin', '1 tsk kanel', '40 g valnødder', 'olie'],
 trin:['Rør mel, gær, sukker og mælk til en blød dej. Lad den hæve 1 time.', 'Bland farin, kanel og hakkede nødder.', 'Del dejen i 8, tryk dem flade, kom fyld i midten, og luk dem.', 'Steg dem i olie, og tryk dem flade med en paletkniv. Steg til de er gyldne på begge sider.']},
{id:'n24-lv-ko-bingsu',kat:'Korea',navn:'Bingsu – knust is med frugt og kondenseret mælk',foto:'fotos/retter/v40/frugtsalat.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 dl mælk', '4 spsk kondenseret mælk', '250 g jordbær', '1 mango', '4 spsk müsli eller kiks'],
 trin:['Frys mælken i en flad boks i 4 timer.', 'Skrab den frosne mælk til fnug med en gaffel.', 'Fordel i skåle, og læg frugt og knuste kiks på.', 'Hæld kondenseret mælk over.']},
{id:'n24-lv-ko-yaksik',kat:'Korea',navn:'Yaksik – sød ris med nødder og dadler',foto:'fotos/retter/risengrod.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g klæbrisris', '60 g brun farin', '2 spsk sojasovs', '2 spsk sesamolie', '1 tsk kanel', '60 g dadler', '50 g valnødder'],
 trin:['Læg risene i blød i 2 timer, og damp dem møre i 30 min.', 'Rør farin, soja, sesamolie og kanel i de varme ris.', 'Vend hakkede dadler og nødder i.', 'Tryk det i en form, lad det køle, og skær i firkanter.']},
{id:'n24-lv-ko-pære',kat:'Korea',navn:'Dampede pærer med ingefær og honning',foto:'fotos/retter/v4/f-bagtaeble.jpg',tid:35,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 pærer', '4 tsk honning', '1 stk ingefær (2 cm)', '12 sorte peberkorn', '2 spsk pinjekerner'],
 trin:['Skær toppen af pærerne, og tag kernehuset ud.', 'Kom honning, et skiveskåret stykke ingefær og 3 peberkorn i hver.', 'Sæt toppen på, og damp pærerne i 25 min.', 'Servér med ristede pinjekerner.']},
{id:'n24-lv-ko-sesamkiks',kat:'Korea',navn:'Koreanske honningkager (yakgwa)',foto:'fotos/retter/v9/d-klejner.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g hvedemel', '3 spsk sesamolie', '4 spsk honning', '1 tsk ingefær', '150 g sirup', 'olie til fritering'],
 trin:['Rør mel og sesamolie, og ælt honning og ingefær i til en fast dej.', 'Rul den 1 cm tyk, og skær små firkanter.', 'Steg dem langsomt i olie ved lav varme i 10 min.', 'Læg dem i varm sirup i 1 time.']},
{id:'n24-lv-vi-che-ba-mau',kat:'Vietnam',navn:'Chè – sød dessert med bønner og kokos',foto:'fotos/retter/v7/k-kokosris.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['100 g mungbønner (flækkede)', '1 dåse kidneybønner', '4 dl kokosmælk', '4 spsk sukker', 'knust is'],
 trin:['Kog mungbønnerne møre i vand med 2 spsk sukker.', 'Skyl kidneybønnerne, og vend dem i resten af sukkeret.', 'Varm kokosmælken med et knsp salt.', 'Læg bønnerne lagvis i glas med knust is, og hæld kokosmælk over.']},
{id:'n24-lv-vi-flan',kat:'Vietnam',navn:'Bánh flan – karamelbudding med kaffe',foto:'fotos/retter/v7/k-creme-brulee.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['100 g sukker', '4 æg', '4 dl mælk', '4 spsk kondenseret mælk', '1 tsk vanilje', '4 spsk stærk kaffe'],
 trin:['Smelt sukkeret til karamel, og hæld det i 4 små forme.', 'Pisk æg, mælk, kondenseret mælk og vanilje.', 'Si det i formene, og bag i vandbad ved 150 grader i 40 min.', 'Stil dem koldt, vend dem ud, og hæld lidt kaffe over.']},
{id:'n24-lv-vi-banankage',kat:'Vietnam',navn:'Bánh chuối – bagt banankage med kokos',foto:'fotos/retter/v9/bg-banankage.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['5 modne bananer', '4 skiver toastbrød', '3 dl kokosmælk', '2 æg', '80 g sukker', '2 spsk smør'],
 trin:['Tænd ovnen på 180 grader.', 'Riv brødet i stykker, og læg det i blød i kokosmælken.', 'Mos 3 bananer, og rør æg, sukker og smeltet smør i. Vend brødet i.', 'Hæld det i en form, læg skiver af resten af bananerne på, og bag i 45 min.']},
{id:'n24-lv-vi-kaffeis',kat:'Vietnam',navn:'Vietnamesisk kaffeis',foto:'fotos/retter/v40/chokomousse.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 dl stærk kaffe', '1 dåse kondenseret mælk', '3 dl piskefløde'],
 trin:['Rør kaffe og kondenseret mælk sammen, og lad det køle.', 'Pisk fløden let, og vend den i.', 'Frys det i 6 timer.']},
{id:'n24-lv-vi-mango-kokos',kat:'Vietnam',navn:'Mango med klæbris og kokosmælk',foto:'fotos/retter/v7/k-kokosris.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g klæbrisris', '3 dl kokosmælk', '4 spsk sukker', '1 knsp salt', '2 mangoer', '1 spsk sesamfrø'],
 trin:['Læg risene i blød i 2 timer, og damp dem møre.', 'Varm kokosmælk, sukker og salt, og rør halvdelen i risene.', 'Servér med mango i skiver.', 'Hæld resten af kokosmælken over, og drys med sesam.']},
{id:'n24-lv-gr-yoghurt-honning',kat:'Grækenland',navn:'Græsk yoghurt med honning og valnødder',foto:'fotos/retter/v40/frugtsalat.jpg',tid:5,portioner:4,tags:['dessert', 'vegetar'],
 ing:['500 g græsk yoghurt', '4 spsk honning', '60 g valnødder', '1 tsk kanel'],
 trin:['Fordel yoghurten i 4 skåle.', 'Rist valnødderne på en tør pande, og hak dem groft.', 'Drys nødder og kanel over, og hæld honning på.']},
{id:'n24-lv-gr-rizogalo',kat:'Grækenland',navn:'Rizogalo – græsk risengrød med kanel og citron',foto:'fotos/retter/risengrod.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['100 g grødris', '1 l mælk', '80 g sukker', '1 citron (skal)', '1 tsk vanilje', '1 tsk kanel'],
 trin:['Kog risene i 2 dl vand, til vandet er suget op.', 'Kom mælk og citronskal i, og kog ved lav varme i 30 min. Rør tit.', 'Rør sukker og vanilje i.', 'Servér lun eller kold med kanel.']},
{id:'n24-lv-gr-loukoumades',kat:'Grækenland',navn:'Loukoumades – græske honningkugler',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g hvedemel', '7 g tørgær', '1 tsk sukker', '2,5 dl lunkent vand', '6 spsk honning', '1 tsk kanel', '30 g valnødder', 'olie'],
 trin:['Rør mel, gær, sukker og vand til en tyk dej. Lad den hæve 1 time.', 'Tag små klumper med en ske, og frituer dem gyldne.', 'Varm honningen med 2 spsk vand.', 'Hæld honning over, og drys med kanel og hakkede valnødder.']},
{id:'n24-lv-me-mahalabia',kat:'Mellemøsten',navn:'Mahalabia – mælkebudding med rosenvand',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['7 dl mælk', '50 g majsstivelse', '80 g sukker', '1 spsk rosenvand', '30 g pistacienødder'],
 trin:['Pisk majsstivelsen ud i lidt kold mælk.', 'Varm resten af mælken med sukkeret, og pisk stivelsen i. Kog under omrøring, til den tykner.', 'Rør rosenvand i, og hæld den i 4 skåle.', 'Stil den koldt, og drys med hakkede pistacienødder.']},
{id:'n24-lv-me-basbousa',kat:'Mellemøsten',navn:'Basbousa – semuljekage med sirup',foto:'fotos/retter/v9/bg-citronkage.jpg',tid:50,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g semuljegryn', '100 g sukker', '2,5 dl yoghurt', '100 g smør', '1 tsk bagepulver', '30 g mandler', '150 g sukker til sirup', '1 citron'],
 trin:['Tænd ovnen på 180 grader.', 'Rør gryn, sukker, yoghurt, smeltet smør og bagepulver sammen, og tryk det i en form. Skær ruder, og læg en mandel på hver.', 'Bag i 35 min.', 'Kog sukker, 1,5 dl vand og citronsaft til sirup, og hæld det over den varme kage.']},
{id:'n24-lv-me-om-ali',kat:'Mellemøsten',navn:'Om Ali – brødbudding med nødder og rosiner',foto:'fotos/retter/v9/bg-aebletaerte.jpg',tid:40,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 rulle butterdej', '7 dl mælk', '2 dl piskefløde', '80 g sukker', '60 g blandede nødder', '40 g rosiner', '2 spsk kokosmel'],
 trin:['Bag butterdejen gylden, og bræk den i stykker i et ovnfast fad.', 'Drys nødder, rosiner og kokos over.', 'Varm mælk og sukker, og hæld det over.', 'Hæld fløden over, og bag ved 220 grader i 15 min., til toppen er gylden.']},
{id:'n24-lv-me-dadler',kat:'Mellemøsten',navn:'Fyldte dadler med mandler og tahin',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:10,portioner:4,tags:['dessert', 'vegetar'],
 ing:['20 dadler', '20 mandler', '3 spsk tahin', '1 spsk honning', '1 spsk sesamfrø'],
 trin:['Skær dadlerne op, og tag stenen ud.', 'Rør tahin og honning sammen.', 'Kom en lille klat i hver dadel, og tryk en mandel ned.', 'Drys med sesam.']},
{id:'n24-lv-me-halva-parfait',kat:'Mellemøsten',navn:'Halva-parfait med pistacie',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g halva', '3 æg', '60 g sukker', '3 dl piskefløde', '30 g pistacienødder'],
 trin:['Pisk æggeblommer og sukker lyst.', 'Pisk fløden let, og vend den i sammen med smuldret halva.', 'Pisk hviderne stive, og vend dem i.', 'Hæld i en form, og frys i 5 timer. Drys med pistacie.']},
{id:'n24-lv-ma-appelsin-kanel',kat:'Marokko',navn:'Appelsiner med kanel og appelsinblomstvand',foto:'fotos/retter/v40/frugtsalat.jpg',tid:10,portioner:4,tags:['dessert', 'vegetar'],
 ing:['5 appelsiner', '1 spsk appelsinblomstvand', '1 tsk kanel', '1 spsk flormelis', '6 mynteblade'],
 trin:['Skræl appelsinerne, og skær dem i tynde skiver.', 'Læg dem på et fad, og dryp appelsinblomstvand over.', 'Si kanel og flormelis over.', 'Pynt med mynte.']},
{id:'n24-lv-ma-ghriba',kat:'Marokko',navn:'Ghriba – marokkanske kokossmåkager',foto:'fotos/retter/v9/bg-kokosmakroner.jpg',tid:35,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g kokosmel', '100 g sukker', '2 æg', '50 g smør', '1 tsk bagepulver', 'flormelis'],
 trin:['Tænd ovnen på 180 grader.', 'Rør kokos, sukker, æg, smeltet smør og bagepulver sammen.', 'Rul små kugler, og vend dem i flormelis.', 'Bag i 12 min., til de revner fint.']},
{id:'n24-lv-ma-sefa',kat:'Marokko',navn:'Seffa – sød couscous med kanel og mandler',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g couscous', '50 g smør', '60 g mandler', '3 spsk flormelis', '2 tsk kanel', '40 g rosiner'],
 trin:['Hæld 2,5 dl kogende vand over couscousen, og lad den trække 5 min.', 'Rør smør i, og løsn den med en gaffel.', 'Rist og hak mandlerne.', 'Form couscousen som en lille bakke, og pynt med mandler, rosiner, kanel og flormelis.']},
{id:'n24-lv-ma-dadel-mandelmilk',kat:'Marokko',navn:'Ris med mandelmælk og kanel',foto:'fotos/retter/risengrod.jpg',tid:40,portioner:4,tags:['dessert', 'vegetar'],
 ing:['100 g grødris', '8 dl mandelmælk', '60 g sukker', '1 spsk appelsinblomstvand', '1 tsk kanel', '30 g mandler'],
 trin:['Kog risene i mandelmælken ved lav varme i 35 min. Rør tit.', 'Rør sukker og appelsinblomstvand i.', 'Servér med kanel og ristede mandler.']},
{id:'n24-lv-ma-chebakia',kat:'Marokko',navn:'Chebakia – sesamkager med honning',foto:'fotos/retter/v9/d-klejner.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['300 g hvedemel', '60 g sesamfrø (ristede og knuste)', '1 tsk anis', '1 æg', '60 g smør', '1 spsk eddike', '1 knsp safran', '250 g honning', 'olie'],
 trin:['Rør mel, sesam, anis, æg, smeltet smør, eddike og safran til en fast dej.', 'Rul dejen tyndt, skær firkanter med 4 snit, og fold dem til små blomster.', 'Frituer dem gyldne.', 'Vend dem straks i varm honning, og drys med sesam.']},
{id:'n24-lv-fr-tarte-tatin',kat:'Frankrig',navn:'Tarte tatin – omvendt æbletærte',foto:'fotos/retter/v9/bg-aebletaerte.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['6 æbler', '100 g sukker', '50 g smør', '1 rulle butterdej'],
 trin:['Tænd ovnen på 200 grader.', 'Smelt sukkeret til karamel i en ovnfast pande, og rør smørret i.', 'Læg æbler i både tæt i karamellen, og kog dem 10 min.', 'Læg butterdejen over, stik den ned langs kanten, og bag i 25 min. Vend tærten ud på et fad.']},
{id:'n24-lv-fr-ile-flottante',kat:'Frankrig',navn:'Île flottante – svævende øer',foto:'fotos/retter/v9/bg-marengs.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 æg', '100 g sukker', '5 dl mælk', '1 tsk vanilje', '50 g sukker til karamel'],
 trin:['Pisk hviderne stive med 50 g sukker. Pochér skefulde i varm mælk 1 min. på hver side.', 'Pisk blommerne med resten af sukkeret, og rør den varme mælk og vanilje i.', 'Varm cremen under omrøring, til den tykner let (den må ikke koge).', 'Hæld cremen i skåle, læg øerne på, og dryp med karamel.']},
{id:'n24-lv-es-churros',kat:'Spanien',navn:'Churros med chokoladesovs',foto:'fotos/retter/v9/bg-vandbakkelser.jpg',tid:40,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2,5 dl vand', '1 spsk sukker', '1 knsp salt', '150 g hvedemel', 'olie til fritering', '2 spsk sukker og 1 tsk kanel', '100 g mørk chokolade', '1,5 dl mælk'],
 trin:['Kog vand, sukker og salt op, og rør melet i med en ske til en blank dej.', 'Kom dejen i en sprøjtepose med stjernetyl, og sprøjt lange stænger ned i varm olie.', 'Steg dem gyldne, og vend dem i kanelsukker.', 'Smelt chokoladen i varm mælk, og dyp churros i.']},
{id:'n24-lv-es-crema-catalana',kat:'Spanien',navn:'Crema catalana',foto:'fotos/retter/v7/k-creme-brulee.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['5 dl mælk', '1 citron (skal)', '1 kanelstang', '5 æggeblommer', '100 g sukker', '2 spsk majsstivelse', '4 spsk sukker til karamel'],
 trin:['Varm mælk, citronskal og kanel, og lad det trække 10 min.', 'Pisk blommer, sukker og majsstivelse, og hæld den varme mælk i.', 'Varm cremen under omrøring, til den tykner, og hæld den i 4 skåle. Stil koldt.', 'Drys sukker over, og brænd det med en gasbrænder eller under ovnens grill.']},
{id:'n24-lv-es-flan',kat:'Spanien',navn:'Flan – spansk karamelbudding',foto:'fotos/retter/v7/k-creme-brulee.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g sukker', '4 æg', '5 dl mælk', '1 tsk vanilje'],
 trin:['Smelt 100 g sukker til karamel, og hæld den i en form.', 'Pisk æg, resten af sukkeret, mælk og vanilje.', 'Si det i formen, og bag i vandbad ved 160 grader i 45 min.', 'Stil den koldt, og vend den ud på et fad.']},
{id:'n24-lv-es-arroz-leche',kat:'Spanien',navn:'Arroz con leche – spansk risengrød',foto:'fotos/retter/risengrod.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['100 g grødris', '1 l mælk', '1 kanelstang', '1 citron (skal)', '80 g sukker', '1 tsk kanel'],
 trin:['Kog ris, mælk, kanelstang og citronskal ved lav varme i 35–40 min. Rør tit.', 'Tag kanelstang og citronskal op.', 'Rør sukkeret i.', 'Servér kold med kanel drysset over.']},
{id:'n24-lv-es-torrijas',kat:'Spanien',navn:'Torrijas – spansk arme riddere',foto:'fotos/retter/v4/b-amerikanske.jpg',tid:25,portioner:4,tags:['dessert', 'vegetar'],
 ing:['8 skiver hvedebrød (gerne dagsgammelt)', '4 dl mælk', '1 kanelstang', '1 citron (skal)', '2 æg', '4 spsk sukker', '1 tsk kanel', 'olie'],
 trin:['Varm mælken med kanelstang, citronskal og 2 spsk sukker.', 'Læg brødet i den lune mælk, og vend det derefter i sammenpisket æg.', 'Steg skiverne gyldne i olie.', 'Vend dem i kanelsukker.']},
{id:'n24-lv-es-turron-is',kat:'Spanien',navn:'Turrón-is med mandler og honning',foto:'fotos/retter/v40/chokomousse.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['3 dl piskefløde', '3 æggeblommer', '4 spsk honning', '100 g mandler', '1 citron (skal)'],
 trin:['Rist og hak mandlerne.', 'Pisk æggeblommer og honning lyst.', 'Pisk fløden let, og vend den i sammen med mandler og citronskal.', 'Frys i en form i 6 timer.']},
{id:'n24-lv-mx-tres-leches',kat:'Mexicansk & street food',navn:'Tres leches – kage med tre slags mælk',foto:'fotos/retter/v9/bg-sandkage.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 æg', '150 g sukker', '150 g hvedemel', '1 tsk bagepulver', '1 dåse kondenseret mælk', '2 dl mælk', '2 dl piskefløde', '1 tsk kanel'],
 trin:['Tænd ovnen på 180 grader. Pisk æg og sukker lyst, og vend mel og bagepulver i.', 'Bag kagen i en form i 25 min.', 'Stik huller i den varme kage, og hæld kondenseret mælk og mælk over.', 'Stil den koldt, smør flødeskum på, og drys med kanel.']},
{id:'n24-lv-mx-arroz-leche',kat:'Mexicansk & street food',navn:'Mexicansk risdessert med kanel og rosiner',foto:'fotos/retter/risengrod.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['100 g grødris', '8 dl mælk', '1 kanelstang', '4 spsk kondenseret mælk', '40 g rosiner', '1 tsk kanel'],
 trin:['Kog risene i 2 dl vand med kanelstangen, til vandet er suget op.', 'Kom mælken i, og kog ved lav varme i 30 min.', 'Rør kondenseret mælk og rosiner i.', 'Servér med kanel.']},
{id:'n24-lv-mx-churro-is',kat:'Mexicansk & street food',navn:'Bagte bananer med kanel og dulce de leche',foto:'fotos/retter/v4/f-bagtaeble.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 bananer', '2 spsk smør', '2 spsk brun farin', '1 tsk kanel', '4 spsk dulce de leche', 'vaniljeis'],
 trin:['Flæk bananerne på langs.', 'Steg dem i smør, og drys med farin og kanel.', 'Steg, til de er karamelliserede.', 'Servér med is og dulce de leche.']},
{id:'n24-lv-mx-flan',kat:'Mexicansk & street food',navn:'Mexicansk flan med kondenseret mælk',foto:'fotos/retter/v7/k-creme-brulee.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['120 g sukker', '1 dåse kondenseret mælk', '3 dl mælk', '4 æg', '1 tsk vanilje'],
 trin:['Smelt sukkeret til karamel, og hæld den i en form.', 'Blend kondenseret mælk, mælk, æg og vanilje.', 'Hæld det i formen, og bag i vandbad ved 160 grader i 50 min.', 'Stil den koldt natten over, og vend den ud.']},
{id:'n24-lv-mx-chokolade',kat:'Mexicansk & street food',navn:'Mexicansk chokolademousse med kanel og chili',foto:'fotos/retter/v40/chokomousse.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g mørk chokolade', '3 æg', '2 dl piskefløde', '1 tsk kanel', '1 knsp chili'],
 trin:['Smelt chokoladen, og rør æggeblommer, kanel og chili i.', 'Pisk fløden let, og vend den i.', 'Pisk hviderne stive, og vend dem forsigtigt i.', 'Fordel i glas, og stil koldt i 3 timer.']},
{id:'n24-lv-de-kaiserschmarrn',kat:'Tyskland',navn:'Kaiserschmarrn – revne pandekager med blommekompot',foto:'fotos/retter/pandekager.jpg',tid:25,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 æg', '2,5 dl mælk', '125 g hvedemel', '2 spsk sukker', '40 g rosiner', '30 g smør', 'flormelis', '300 g blommer'],
 trin:['Kog blommerne med lidt sukker og vand til kompot.', 'Pisk blommer, mælk, mel og sukker. Pisk hviderne stive, og vend dem i.', 'Steg dejen i smør med rosiner, vend den, og riv den i stykker med to gafler.', 'Drys med flormelis, og servér med kompotten.']},
{id:'n24-lv-de-rote-gruetze',kat:'Tyskland',navn:'Rote Grütze med vaniljesovs',foto:'fotos/retter/v4/d-roedgroed.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['500 g røde bær (frosne)', '2 dl saft', '60 g sukker', '3 spsk majsstivelse', '4 dl mælk', '2 æggeblommer', '1 tsk vanilje'],
 trin:['Kog bær, saft og sukker op. Jævn med 2 spsk majsstivelse udrørt i vand.', 'Pisk blommer, 1 spsk majsstivelse, vanilje og 2 spsk sukker, og hæld varm mælk i.', 'Varm sovsen under omrøring, til den tykner.', 'Servér grøden kold med vaniljesovsen.']},
{id:'n24-lv-de-bratapfel',kat:'Tyskland',navn:'Bratäpfel – bagte æbler med marcipan og nødder',foto:'fotos/retter/v4/f-bagtaeble.jpg',tid:35,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 æbler', '60 g marcipan', '30 g hasselnødder', '30 g rosiner', '1 tsk kanel', '1 spsk smør'],
 trin:['Tænd ovnen på 200 grader. Tag kernehuset ud af æblerne.', 'Rør revet marcipan, hakkede nødder, rosiner og kanel.', 'Fyld æblerne, og læg en klat smør på.', 'Bag i 25 min., og servér med vaniljesovs.']},
{id:'n24-lv-de-quarkspeise',kat:'Tyskland',navn:'Quarkspeise med bær',foto:'fotos/retter/v40/frugtsalat.jpg',tid:10,portioner:4,tags:['dessert', 'vegetar'],
 ing:['500 g kvark eller skyr', '1 dl piskefløde', '3 spsk sukker', '1 tsk vanilje', '1 citron (skal)', '300 g bær'],
 trin:['Pisk fløden let.', 'Rør kvark, sukker, vanilje og citronskal sammen, og vend fløden i.', 'Læg cremen lagvis med bær i glas.']},
{id:'n24-lv-de-schwarzwald-glas',kat:'Tyskland',navn:'Schwarzwald-dessert i glas',foto:'fotos/retter/v40/trifli.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g chokoladekage eller brownie', '300 g kirsebær (frosne eller på glas)', '3 dl piskefløde', '1 spsk sukker', '30 g mørk chokolade'],
 trin:['Smuldr kagen i bunden af 4 glas.', 'Kog kirsebærrene op med lidt sukker, og lad dem køle.', 'Læg kirsebær og flødeskum lagvis over kagen.', 'Riv chokolade over.']},
{id:'n24-lv-pl-sernik',kat:'Polen',navn:'Sernik – polsk ostekage',foto:'fotos/retter/v9/bg-cheesecake.jpg',tid:80,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g mørdejskiks', '75 g smør', '750 g flødeost eller kvark', '150 g sukker', '4 æg', '1 citron (skal)', '1 tsk vanilje'],
 trin:['Tænd ovnen på 170 grader. Knus kiksene, rør smeltet smør i, og tryk det i en springform.', 'Rør ost, sukker, æg, citronskal og vanilje glat.', 'Hæld det over bunden, og bag i 60 min.', 'Lad kagen køle i ovnen med lågen på klem.']},
{id:'n24-lv-pl-pierogi-blaabaer',kat:'Polen',navn:'Pierogi med blåbær og creme fraiche',foto:'fotos/retter/pandekager.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['300 g hvedemel', '1 æg', '1,5 dl lunkent vand', '300 g blåbær', '2 spsk sukker', '2 dl creme fraiche'],
 trin:['Ælt mel, æg og vand til en blød dej. Lad den hvile 20 min.', 'Rul den tyndt, og stik runde stykker ud.', 'Kom blåbær og lidt sukker i midten, fold dem, og tryk kanten sammen.', 'Kog dem i let saltet vand, til de flyder op, og servér med sødet creme fraiche.']},
{id:'n24-lv-pl-kisiel',kat:'Polen',navn:'Kisiel – polsk bærgrød',foto:'fotos/retter/v4/d-roedgroed.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['400 g blandede bær', '6 dl vand', '80 g sukker', '3 spsk kartoffelmel'],
 trin:['Kog bær, 5 dl vand og sukker op.', 'Rør kartoffelmel ud i 1 dl koldt vand.', 'Tag gryden af varmen, og rør melet i, til grøden tykner.', 'Servér lun eller kold.']},
{id:'n24-lv-pl-racuchy',kat:'Polen',navn:'Racuchy – små æblepandekager',foto:'fotos/retter/pandekager.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 æbler', '250 g hvedemel', '2,5 dl kærnemælk', '1 æg', '2 spsk sukker', '1 tsk bagepulver', 'olie', 'flormelis'],
 trin:['Rør mel, kærnemælk, æg, sukker og bagepulver til en tyk dej.', 'Riv eller skær æblerne i små tern, og vend dem i.', 'Steg små pandekager i olie, til de er gyldne.', 'Drys med flormelis.']},
{id:'n24-lv-pl-makowiec-glas',kat:'Polen',navn:'Valmuefrø-creme med appelsin',foto:'fotos/retter/v40/trifli.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['100 g blå birkes (valmuefrø)', '2 dl mælk', '3 spsk honning', '250 g mascarpone', '1 appelsin', '4 tørre kiks'],
 trin:['Kog birkes i mælken i 10 min., og lad det køle.', 'Rør honning, mascarpone og appelsinskal i.', 'Smuldr kiks i glas, og fordel cremen over.', 'Pynt med appelsinstykker.']},
{id:'n24-lv-hu-palacsinta',kat:'Ungarn',navn:'Palacsinta – ungarske pandekager med abrikos og nødder',foto:'fotos/retter/pandekager.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['125 g hvedemel', '2 æg', '3 dl mælk', '1 knsp salt', 'smør', '150 g abrikosmarmelade', '60 g valnødder', 'flormelis'],
 trin:['Pisk mel, æg, mælk og salt til en tynd dej.', 'Bag tynde pandekager i smør.', 'Smør marmelade på, drys med hakkede nødder, og rul dem.', 'Drys med flormelis.']},
{id:'n24-lv-hu-somloi',kat:'Ungarn',navn:'Somlói galuska – trifli med chokolade og nødder',foto:'fotos/retter/v40/trifli.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g lys sandkage', '1 dl appelsinjuice', '4 dl vaniljecreme', '60 g valnødder', '40 g rosiner', '80 g mørk chokolade', '1 dl fløde', '2 dl piskefløde'],
 trin:['Skær kagen i tern, og dryp juice over.', 'Læg kage, creme, nødder og rosiner lagvis i en skål.', 'Smelt chokoladen i varm fløde til en sovs.', 'Servér med flødeskum og chokoladesovs.']},
{id:'n24-lv-hu-rizsfelfujt',kat:'Ungarn',navn:'Rizsfelfújt – bagt risbudding',foto:'fotos/retter/risengrod.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['120 g grødris', '7 dl mælk', '3 æg', '80 g sukker', '1 citron (skal)', '30 g rosiner', '150 g abrikosmarmelade'],
 trin:['Kog risene i mælken i 25 min., og lad dem køle lidt.', 'Rør blommer, sukker, citronskal og rosiner i.', 'Pisk hviderne stive, og vend dem i. Hæld halvdelen i et fad, kom marmelade på, og dæk med resten.', 'Bag ved 180 grader i 30 min.']},
{id:'n24-lv-hu-goedrek',kat:'Ungarn',navn:'Ungarske kirsebær-flødeboller (meggyes)',foto:'fotos/retter/v9/bg-aebletaerte.jpg',tid:50,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 rulle butterdej', '300 g kirsebær (frosne)', '3 spsk sukker', '2 spsk majsstivelse', '1 æg'],
 trin:['Tænd ovnen på 200 grader.', 'Kog kirsebær, sukker og majsstivelse, til det tykner. Lad det køle.', 'Skær dejen i firkanter, kom fyld på, og fold dem til trekanter.', 'Pensl med æg, og bag i 20 min.']},
{id:'n24-lv-hu-flodni-glas',kat:'Ungarn',navn:'Æbler, valmue og nødder i glas (flódni-dessert)',foto:'fotos/retter/v40/trifli.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 æbler', '50 g blå birkes', '60 g valnødder', '3 spsk honning', '250 g skyr', '4 tørre kiks'],
 trin:['Riv æblerne, og steg dem kort med 1 spsk honning.', 'Kog birkes i lidt vand med 1 spsk honning.', 'Rør skyr med resten af honningen.', 'Læg kiks, æbler, birkes, skyr og nødder lagvis i glas.']},
{id:'n24-lv-la-brigadeiro',kat:'Brasilien',navn:'Brigadeiros – brasilianske chokoladekugler',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 dåse kondenseret mælk', '2 spsk kakao', '1 spsk smør', 'krymmel'],
 trin:['Kog kondenseret mælk, kakao og smør ved lav varme, og rør hele tiden, til massen slipper gryden (ca. 10 min.).', 'Hæld den på en smurt tallerken, og lad den køle.', 'Rul små kugler med smurte hænder.', 'Rul dem i krymmel, og læg dem i små papirforme.']},
{id:'n24-lv-la-pudim',kat:'Brasilien',navn:'Pudim – brasiliansk karamelbudding',foto:'fotos/retter/v7/k-creme-brulee.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g sukker', '1 dåse kondenseret mælk', '4 dl mælk', '3 æg'],
 trin:['Smelt sukkeret til karamel, og hæld det i en form.', 'Blend kondenseret mælk, mælk og æg.', 'Hæld det i formen, og bag i vandbad ved 170 grader i 50 min.', 'Stil den koldt, og vend den ud.']},
{id:'n24-lv-la-alfajores',kat:'Argentina',navn:'Alfajores – småkager med dulce de leche',foto:'fotos/retter/v4/b-cookies.jpg',tid:50,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g majsstivelse', '100 g hvedemel', '1 tsk bagepulver', '100 g smør', '80 g sukker', '2 æggeblommer', '1 tsk vanilje', '200 g dulce de leche', '3 spsk kokosmel'],
 trin:['Rør smør og sukker luftigt, og rør blommer og vanilje i. Ælt mel, stivelse og bagepulver i.', 'Rul dejen 5 mm tyk, og stik små runde kager ud.', 'Bag ved 170 grader i 10 min. De skal være lyse.', 'Læg dulce de leche mellem to kager, og rul kanten i kokos.']},
{id:'n24-lv-la-arroz-doce',kat:'Peru',navn:'Arroz zambito – peruviansk ris med panela og kokos',foto:'fotos/retter/risengrod.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g grødris', '6 dl vand', '120 g brun farin', '1 kanelstang', '4 nelliker', '40 g rosiner', '30 g kokosmel', '1 dl mælk'],
 trin:['Kog risene i vand med kanel og nelliker i 25 min.', 'Rør farin, rosiner og kokos i.', 'Kog 10 min. mere, og rør mælken i.', 'Servér lun.']},
{id:'n24-lv-la-mousse-maracuja',kat:'Brasilien',navn:'Passionsfrugt-mousse (mousse de maracujá)',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 dåse kondenseret mælk', '2 dl piskefløde', '1,5 dl passionsfrugtsaft', '2 passionsfrugter'],
 trin:['Blend kondenseret mælk og passionsfrugtsaft.', 'Pisk fløden let, og vend den i.', 'Fordel i glas, og stil koldt i 3 timer.', 'Pynt med kernerne fra passionsfrugterne.']},
{id:'n24-lv-la-dulce-pandekager',kat:'Argentina',navn:'Panqueques con dulce de leche',foto:'fotos/retter/pandekager.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['125 g hvedemel', '2 æg', '3 dl mælk', 'smør', '200 g dulce de leche', '1 spsk sukker'],
 trin:['Pisk mel, æg og mælk til en tynd dej.', 'Bag tynde pandekager i smør.', 'Smør dulce de leche på, og rul dem.', 'Drys med sukker, og brænd det let med en gasbrænder, hvis du har en.']},
{id:'n24-lv-tr-sutlac',kat:'Tyrkiet',navn:'Sütlaç – tyrkisk bagt risbudding',foto:'fotos/retter/risengrod.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['80 g grødris', '1 l mælk', '120 g sukker', '2 spsk rismel', '1 tsk vanilje', '1 tsk kanel'],
 trin:['Kog risene i 3 dl vand, til vandet er næsten væk.', 'Kom mælk og sukker i, og kog 15 min. Jævn med rismel udrørt i lidt mælk.', 'Hæld i små ovnfaste skåle, og stil dem i et fad med koldt vand.', 'Brun toppen under ovnens grill. Stil koldt, og drys med kanel.']},
{id:'n24-lv-tr-baklava',kat:'Tyrkiet',navn:'Baklava med pistacie',foto:'fotos/retter/v9/bg-noeddekage.jpg',tid:90,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 pakke filodej', '150 g smør', '250 g pistacienødder eller valnødder', '300 g sukker', '2,5 dl vand', '1 citron (saft)'],
 trin:['Tænd ovnen på 180 grader. Smelt smørret, og hak nødderne fint.', 'Læg 10 plader filodej i et fad, og pensl smør mellem hver. Drys nødder over, og dæk med 10 plader mere.', 'Skær ruder, og bag i 45 min., til den er gylden.', 'Kog sukker, vand og citronsaft til sirup, og hæld det over den varme baklava. Lad den trække i mindst 4 timer.']},
{id:'n24-lv-tr-irmik-helvasi',kat:'Tyrkiet',navn:'Irmik helvası – semuljehalva med pinjekerner',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:25,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g semuljegryn', '100 g smør', '40 g pinjekerner', '5 dl mælk', '150 g sukker'],
 trin:['Smelt smørret, og rist gryn og pinjekerner gyldne under omrøring i 10 min.', 'Varm mælk og sukker.', 'Hæld mælken i grynene (det sprøjter), og rør, til den er suget op.', 'Læg låg på i 10 min., og servér lun med kanel.']},
{id:'n24-lv-tr-kunefe',kat:'Tyrkiet',navn:'Künefe – sprød dej med ost og sirup',foto:'fotos/retter/v9/bg-noeddekage.jpg',tid:40,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g kataifi-dej (eller knuste brudte filodej-strimler)', '100 g smør', '250 g mozzarella', '200 g sukker', '2 dl vand', '1 citron (saft)', '30 g pistacienødder'],
 trin:['Kog sukker, vand og citronsaft til sirup.', 'Vend dejen i smeltet smør, og tryk halvdelen i en pande.', 'Læg osten over, og dæk med resten af dejen.', 'Steg den gylden på begge sider, hæld sirup over, og drys med pistacie.']},
{id:'n24-lv-tr-ayva',kat:'Tyrkiet',navn:'Ayva tatlısı – pocherede kvæder eller pærer i sirup',foto:'fotos/retter/v4/f-bagtaeble.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 kvæder eller 4 hårde pærer', '150 g sukker', '4 nelliker', '3 dl vand', '4 spsk græsk yoghurt', '30 g valnødder'],
 trin:['Halvér frugten, og tag kernehuset ud.', 'Læg den i en gryde med sukker, nelliker og vand.', 'Simr under låg i 45 min., til frugten er mør og rødlig.', 'Servér med yoghurt og hakkede valnødder.']},
{id:'n24-lv-pt-arroz-doce',kat:'Portugal',navn:'Arroz doce – portugisisk risengrød med citron',foto:'fotos/retter/risengrod.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['120 g grødris', '1 l mælk', '1 citron (skal)', '100 g sukker', '2 æggeblommer', '1 tsk kanel'],
 trin:['Kog risene i 3 dl vand med citronskal, til vandet er suget op.', 'Kom mælken i, og kog ved lav varme i 30 min.', 'Rør sukker og æggeblommer i, og varm uden at koge.', 'Hæld på et fad, og tegn mønstre med kanel.']},
{id:'n24-lv-pt-baba-camelo',kat:'Portugal',navn:'Baba de camelo – karamelmousse',foto:'fotos/retter/v40/chokomousse.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 dåse dulce de leche (karamelliseret kondenseret mælk)', '4 æg', '30 g mandler'],
 trin:['Rør dulce de leche med æggeblommerne.', 'Pisk hviderne stive, og vend dem forsigtigt i.', 'Fordel i glas, og stil koldt i 3 timer.', 'Drys med ristede, hakkede mandler.']},
{id:'n24-lv-pt-pudim-flan',kat:'Portugal',navn:'Pudim flan – portugisisk karamelbudding',foto:'fotos/retter/v7/k-creme-brulee.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g sukker', '5 dl mælk', '5 æg', '1 citron (skal)', '1 tsk vanilje'],
 trin:['Smelt 100 g sukker til karamel, og hæld det i en form.', 'Varm mælken med citronskal. Pisk æg, resten af sukkeret og vanilje, og hæld mælken i.', 'Si det i formen, og bag i vandbad ved 160 grader i 45 min.', 'Stil den koldt, og vend den ud.']},
{id:'n24-lv-pt-serradura',kat:'Portugal',navn:'Serradura – »savsmuldsdessert« med kiks og fløde',foto:'fotos/retter/v40/trifli.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g marie-kiks eller tørre kiks', '3 dl piskefløde', '4 spsk kondenseret mælk', '1 tsk vanilje'],
 trin:['Knus kiksene helt fint i en blender.', 'Pisk fløden let, og rør kondenseret mælk og vanilje i.', 'Læg kiks og fløde lagvis i 4 glas.', 'Stil koldt i 2 timer.']},
{id:'n24-lv-pt-farofias',kat:'Portugal',navn:'Farófias – æggehvide-skyer i vaniljecreme',foto:'fotos/retter/v9/bg-marengs.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 æg', '120 g sukker', '5 dl mælk', '1 citron (skal)', '1 tsk kanel'],
 trin:['Varm mælken med citronskal. Pisk hviderne stive med 60 g sukker.', 'Pochér store skefulde i mælken 1 min. på hver side, og læg dem på et fad.', 'Pisk blommerne med resten af sukkeret, rør mælken i, og varm, til cremen tykner.', 'Hæld cremen over skyerne, og drys med kanel.']},
{id:'n24-lv-id-klepon',kat:'Indonesien',navn:'Klepon – riskugler med palmesukker og kokos',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:40,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g klæbrisris-mel (glutinøst rismel)', '1,5 dl varmt vand', '1 tsk pandan- eller vaniljeekstrakt', '80 g palmesukker eller brun farin', '80 g kokosmel', '1 knsp salt'],
 trin:['Rør rismel, vand og pandan til en blød dej.', 'Form 20 kugler, og kom lidt sukker i midten af hver. Luk dem godt.', 'Kog dem i vand, til de flyder op, og 1 min. mere.', 'Rul dem i kokos blandet med salt.']},
{id:'n24-lv-id-pisang-goreng',kat:'Indonesien',navn:'Pisang goreng – friterede bananer',foto:'fotos/retter/v4/b-amerikanske.jpg',tid:25,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 bananer', '100 g hvedemel', '2 spsk rismel', '1 spsk sukker', '1,5 dl koldt vand', 'olie', 'honning'],
 trin:['Rør mel, rismel, sukker og vand til en tynd dej.', 'Del bananerne på langs.', 'Vend dem i dejen, og steg dem gyldne og sprøde i olie.', 'Servér med honning.']},
{id:'n24-lv-id-bubur-ketan',kat:'Indonesien',navn:'Bubur ketan hitam – sort risengrød med kokos',foto:'fotos/retter/risengrod.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g sorte ris', '1 l vand', '80 g palmesukker eller brun farin', '1 knsp salt', '2 dl kokosmælk'],
 trin:['Skyl risene, og kog dem i vand i 50 min., til de er bløde og grøden er tyk.', 'Rør sukker og salt i.', 'Varm kokosmælken med et knsp salt.', 'Servér grøden med kokosmælk hældt over.']},
{id:'n24-lv-id-halo-halo',kat:'Indonesien',navn:'Halo-halo – filippinsk dessert med is og frugt',foto:'fotos/retter/v40/frugtsalat.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 mango', '1 dåse ananas', '2 bananer', '4 dl knust is', '2 dl mælk', '4 spsk kondenseret mælk', '4 kugler vaniljeis'],
 trin:['Skær frugten i små stykker, og fordel i 4 høje glas.', 'Kom knust is over.', 'Hæld mælk og kondenseret mælk over.', 'Læg en kugle is på toppen.']},
{id:'n24-lv-id-leche-flan',kat:'Indonesien',navn:'Leche flan – filippinsk karamelbudding',foto:'fotos/retter/v7/k-creme-brulee.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['150 g sukker', '6 æggeblommer', '1 dåse kondenseret mælk', '3 dl mælk', '1 lime (skal)'],
 trin:['Smelt sukkeret til karamel, og hæld det i en form.', 'Rør blommer, kondenseret mælk, mælk og limeskal sammen uden at piske luft i.', 'Si det i formen, dæk med folie, og damp eller bag i vandbad ved 160 grader i 45 min.', 'Stil koldt, og vend den ud.']},
{id:'n24-lv-af-malva',kat:'Afrika',navn:'Malva pudding – sydafrikansk karamelkage',foto:'fotos/retter/v9/bg-chokoladekage.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['1 æg', '150 g sukker', '1 spsk abrikosmarmelade', '150 g hvedemel', '1 tsk natron', '1 spsk smør', '1 tsk eddike', '1,5 dl mælk', '2 dl fløde', '100 g smør', '100 g sukker til sovs'],
 trin:['Tænd ovnen på 180 grader. Pisk æg og sukker lyst, og rør marmelade i.', 'Rør mel, natron, smeltet smør, eddike og mælk i, og bag i et fad i 40 min.', 'Kog fløde, smør, sukker og 1 dl vand til en sovs.', 'Hæld sovsen over den varme kage, og lad den trække. Servér med vaniljesovs.']},
{id:'n24-lv-af-koeksister',kat:'Afrika',navn:'Koeksisters – flettede sirupskager',foto:'fotos/retter/v9/d-klejner.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g hvedemel', '2 tsk bagepulver', '30 g smør', '1,2 dl mælk', '300 g sukker', '2 dl vand', '1 citron (saft)', '1 tsk ingefær', 'olie'],
 trin:['Kog sukker, vand, citronsaft og ingefær til sirup, og stil den i køleskabet.', 'Ælt mel, bagepulver, smør og mælk til en dej. Rul den, skær strimler, og flet dem 3 og 3.', 'Frituer dem gyldne.', 'Læg dem straks i den kolde sirup i 1 min.']},
{id:'n24-lv-af-mandazi',kat:'Afrika',navn:'Mandazi – østafrikanske kokosboller',foto:'fotos/retter/v4/b-boller.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['300 g hvedemel', '1 tsk tørgær', '60 g sukker', '1 tsk kardemomme', '2 dl kokosmælk', 'olie', 'flormelis'],
 trin:['Rør mel, gær, sukker, kardemomme og lun kokosmælk til en blød dej. Lad den hæve 1 time.', 'Rul dejen 1 cm tyk, og skær trekanter.', 'Frituer dem gyldne og pustede.', 'Drys med flormelis.']},
{id:'n24-lv-af-puff-puff',kat:'Afrika',navn:'Puff-puff – vestafrikanske søde dejkugler',foto:'fotos/retter/v4/b-havregrynskugler.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['250 g hvedemel', '1 tsk tørgær', '60 g sukker', '1 knsp muskat', '2 dl lunkent vand', 'olie', 'flormelis'],
 trin:['Rør mel, gær, sukker, muskat og vand til en blød, klistret dej. Lad den hæve 1 time.', 'Tag små klumper med en våd hånd eller ske.', 'Frituer dem gyldne.', 'Drys med flormelis.']},
{id:'n24-lv-af-bananer-ingefaer',kat:'Afrika',navn:'Stegte bananer med kokos og ingefær',foto:'fotos/retter/v4/f-bagtaeble.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 bananer', '2 spsk smør', '2 spsk honning', '1 tsk revet ingefær', '3 spsk kokosmel', '4 spsk græsk yoghurt'],
 trin:['Flæk bananerne på langs.', 'Steg dem i smør, og kom honning og ingefær på.', 'Rist kokosmelet på en tør pande.', 'Servér med yoghurt og kokos.']},
{id:'n24-lv-oe-syrniki',kat:'Østeuropa',navn:'Syrniki – russiske ostepandekager',foto:'fotos/retter/pandekager.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['500 g kvark eller hytteost (afdryppet)', '1 æg', '3 spsk sukker', '6 spsk hvedemel', '1 tsk vanilje', 'smør', '2 dl creme fraiche', 'syltetøj'],
 trin:['Rør ost, æg, sukker, 4 spsk mel og vanilje sammen.', 'Form 12 små, tykke kager, og vend dem i resten af melet.', 'Steg dem gyldne i smør ved middel varme, 3–4 min. på hver side.', 'Servér med creme fraiche og syltetøj.']},
{id:'n24-lv-oe-medovik-glas',kat:'Østeuropa',navn:'Medovik i glas – honningkage med creme',foto:'fotos/retter/v40/trifli.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g honningkiks eller brunkager', '3 dl creme fraiche', '1 dl piskefløde', '3 spsk honning', '1 tsk vanilje'],
 trin:['Knus kiksene groft.', 'Pisk creme fraiche, fløde, honning og vanilje let.', 'Læg kiks og creme lagvis i 4 glas.', 'Stil koldt i mindst 3 timer, så kiksene bliver bløde.']},
{id:'n24-lv-oe-vareniki-kirsebaer',kat:'Østeuropa',navn:'Vareniki med kirsebær',foto:'fotos/retter/pandekager.jpg',tid:60,portioner:4,tags:['dessert', 'vegetar'],
 ing:['300 g hvedemel', '1 æg', '1,5 dl vand', '300 g kirsebær uden sten', '3 spsk sukker', '2 dl creme fraiche'],
 trin:['Ælt mel, æg og vand til en blød dej. Lad den hvile 20 min.', 'Rul den tyndt, og stik runde stykker ud.', 'Kom kirsebær og sukker i midten, fold dem, og tryk kanten godt sammen.', 'Kog dem, til de flyder op, og servér med creme fraiche.']},
{id:'n24-lv-oe-kissel',kat:'Østeuropa',navn:'Kissel – russisk bærgrød',foto:'fotos/retter/v4/d-roedgroed.jpg',tid:15,portioner:4,tags:['dessert', 'vegetar'],
 ing:['400 g tranebær eller ribs', '7 dl vand', '100 g sukker', '3 spsk kartoffelmel'],
 trin:['Kog bær, 6 dl vand og sukker i 5 min., og si saften.', 'Rør kartoffelmel ud i 1 dl koldt vand.', 'Tag gryden af varmen, og rør melet i.', 'Servér lun eller kold.']},
{id:'n24-lv-oe-ptichye',kat:'Østeuropa',navn:'Fuglemælk – luftig vaniljemousse med chokolade',foto:'fotos/retter/v40/chokomousse.jpg',tid:30,portioner:4,tags:['dessert', 'vegetar'],
 ing:['4 blade husblas', '3 æggehvider', '120 g sukker', '100 g blødt smør', '4 spsk kondenseret mælk', '100 g mørk chokolade'],
 trin:['Smelt husblassen i 4 spsk varmt vand.', 'Pisk hviderne stive med sukkeret, og pisk husblassen i.', 'Pisk smør og kondenseret mælk luftigt, og vend det i.', 'Hæld i en form, stil koldt i 2 timer, og hæld smeltet chokolade over.']},
{id:'n24-lv-us-key-lime',kat:'USA',navn:'Key lime pie',foto:'fotos/retter/v7/k-citronfromage.jpg',tid:45,portioner:4,tags:['dessert', 'vegetar'],
 ing:['200 g digestivekiks', '75 g smør', '1 dåse kondenseret mælk', '4 æggeblommer', '4 limefrugter', '2 dl piskefløde'],
 trin:['Tænd ovnen på 175 grader. Knus kiks, rør smeltet smør i, og tryk det i en tærteform.', 'Pisk kondenseret mælk, blommer, limeskal og limesaft.', 'Hæld det i bunden, og bag i 15 min.', 'Stil den koldt, og servér med flødeskum.']},
{id:'n24-lv-us-cobbler',kat:'USA',navn:'Ferskencobbler',foto:'fotos/retter/aeblecrumble.jpg',tid:50,portioner:4,tags:['dessert', 'vegetar'],
 ing:['2 dåser ferskner', '125 g hvedemel', '100 g sukker', '2 tsk bagepulver', '1,5 dl mælk', '75 g smør', '1 tsk kanel'],
 trin:['Tænd ovnen på 190 grader. Smelt smørret i et fad i ovnen.', 'Rør mel, sukker, bagepulver og mælk, og hæld dejen over smørret.', 'Læg fersknerne på, og drys med kanel.', 'Bag i 40 min., og servér med is.']},
{id:'n24-lv-en-eton-mess',kat:'England',navn:'Eton mess – jordbær, marengs og flødeskum',foto:'fotos/retter/v9/bg-marengs.jpg',tid:10,portioner:4,tags:['dessert', 'vegetar'],
 ing:['400 g jordbær', '3 dl piskefløde', '100 g marengs', '1 spsk sukker'],
 trin:['Skær jordbærrene i stykker, og vend dem i sukker.', 'Pisk fløden let.', 'Knus marengsen groft.', 'Vend det hele let sammen, og servér med det samme.']},
{id:'n24-lv-no-riskrem',kat:'Norge',navn:'Riskrem med rød sovs',foto:'fotos/retter/risengrod.jpg',tid:20,portioner:4,tags:['dessert', 'vegetar'],
 ing:['6 dl kold risengrød', '3 dl piskefløde', '2 spsk sukker', '1 tsk vanilje', '300 g hindbær', '1 dl saft', '1 spsk kartoffelmel'],
 trin:['Pisk fløden let med sukker og vanilje.', 'Vend fløden i den kolde grød.', 'Kog hindbær og saft op, og jævn med kartoffelmel udrørt i vand.', 'Servér riskremen med den kolde røde sovs.']}
]);
Object.assign(CA_PRIS,{"n24-lv-it-cannoli-glas": 45.0, "n24-lv-it-affogato": 30.0, "n24-lv-it-zabaglione": 35.0, "n24-lv-it-semifreddo": 40.0, "n24-lv-kin-kokosbudding": 40.0, "n24-lv-kin-sesamkugler": 35.0, "n24-lv-kin-aeggetaerter": 35.0, "n24-lv-kin-frugt-sirup": 25.0, "n24-lv-kin-sod-suppe": 30.0, "n24-lv-kin-maaneskage": 45.0, "n24-lv-ind-gulab": 40.0, "n24-lv-ind-kheer": 25.0, "n24-lv-ind-mango-lassi-is": 40.0, "n24-lv-ind-gajar-halwa": 25.0, "n24-lv-ind-shrikhand": 30.0, "n24-lv-ind-ladoo": 25.0, "n24-lv-th-kluay": 25.0, "n24-lv-th-tapioka": 25.0, "n24-lv-th-kokosis": 35.0, "n24-lv-th-mango-dessert": 35.0, "n24-lv-th-graeskar": 25.0, "n24-lv-jp-dorayaki": 35.0, "n24-lv-jp-matcha-pannacotta": 40.0, "n24-lv-jp-mochi": 40.0, "n24-lv-jp-cheesecake": 45.0, "n24-lv-jp-sesamis": 40.0, "n24-lv-ko-hotteok": 30.0, "n24-lv-ko-bingsu": 35.0, "n24-lv-ko-yaksik": 35.0, "n24-lv-ko-p\u00e6re": 25.0, "n24-lv-ko-sesamkiks": 35.0, "n24-lv-vi-che-ba-mau": 25.0, "n24-lv-vi-flan": 30.0, "n24-lv-vi-banankage": 30.0, "n24-lv-vi-kaffeis": 35.0, "n24-lv-vi-mango-kokos": 35.0, "n24-lv-gr-yoghurt-honning": 30.0, "n24-lv-gr-rizogalo": 20.0, "n24-lv-gr-loukoumades": 30.0, "n24-lv-me-mahalabia": 25.0, "n24-lv-me-basbousa": 35.0, "n24-lv-me-om-ali": 35.0, "n24-lv-me-dadler": 35.0, "n24-lv-me-halva-parfait": 40.0, "n24-lv-ma-appelsin-kanel": 25.0, "n24-lv-ma-ghriba": 25.0, "n24-lv-ma-sefa": 25.0, "n24-lv-ma-dadel-mandelmilk": 25.0, "n24-lv-ma-chebakia": 40.0, "n24-lv-fr-tarte-tatin": 35.0, "n24-lv-fr-ile-flottante": 25.0, "n24-lv-es-churros": 30.0, "n24-lv-es-crema-catalana": 30.0, "n24-lv-es-flan": 25.0, "n24-lv-es-arroz-leche": 20.0, "n24-lv-es-torrijas": 25.0, "n24-lv-es-turron-is": 45.0, "n24-lv-mx-tres-leches": 45.0, "n24-lv-mx-arroz-leche": 20.0, "n24-lv-mx-churro-is": 30.0, "n24-lv-mx-flan": 30.0, "n24-lv-mx-chokolade": 35.0, "n24-lv-de-kaiserschmarrn": 25.0, "n24-lv-de-rote-gruetze": 30.0, "n24-lv-de-bratapfel": 25.0, "n24-lv-de-quarkspeise": 30.0, "n24-lv-de-schwarzwald-glas": 45.0, "n24-lv-pl-sernik": 50.0, "n24-lv-pl-pierogi-blaabaer": 35.0, "n24-lv-pl-kisiel": 20.0, "n24-lv-pl-racuchy": 25.0, "n24-lv-pl-makowiec-glas": 35.0, "n24-lv-hu-palacsinta": 25.0, "n24-lv-hu-somloi": 45.0, "n24-lv-hu-rizsfelfujt": 25.0, "n24-lv-hu-goedrek": 35.0, "n24-lv-hu-flodni-glas": 35.0, "n24-lv-la-brigadeiro": 25.0, "n24-lv-la-pudim": 30.0, "n24-lv-la-alfajores": 35.0, "n24-lv-la-arroz-doce": 25.0, "n24-lv-la-mousse-maracuja": 40.0, "n24-lv-la-dulce-pandekager": 25.0, "n24-lv-tr-sutlac": 20.0, "n24-lv-tr-baklava": 60.0, "n24-lv-tr-irmik-helvasi": 25.0, "n24-lv-tr-kunefe": 45.0, "n24-lv-tr-ayva": 35.0, "n24-lv-pt-arroz-doce": 20.0, "n24-lv-pt-baba-camelo": 30.0, "n24-lv-pt-pudim-flan": 25.0, "n24-lv-pt-serradura": 30.0, "n24-lv-pt-farofias": 25.0, "n24-lv-id-klepon": 30.0, "n24-lv-id-pisang-goreng": 25.0, "n24-lv-id-bubur-ketan": 30.0, "n24-lv-id-halo-halo": 40.0, "n24-lv-id-leche-flan": 30.0, "n24-lv-af-malva": 35.0, "n24-lv-af-koeksister": 35.0, "n24-lv-af-mandazi": 25.0, "n24-lv-af-puff-puff": 20.0, "n24-lv-af-bananer-ingefaer": 25.0, "n24-lv-oe-syrniki": 30.0, "n24-lv-oe-medovik-glas": 40.0, "n24-lv-oe-vareniki-kirsebaer": 35.0, "n24-lv-oe-kissel": 20.0, "n24-lv-oe-ptichye": 45.0, "n24-lv-us-key-lime": 45.0, "n24-lv-us-cobbler": 35.0, "n24-lv-en-eton-mess": 35.0, "n24-lv-no-riskrem": 30.0});
// Version 113
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 114
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 115
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 116
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 117
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 118
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 119
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});
// Version 120
STD_OPSKRIFTER.push(...[

]);
Object.assign(CA_PRIS,{});

// ===== Variationer (version 57) =====
// Ejeren 3.12.2026: »Jeg vil have 5000 opskrifter«. Grundopskrifter (wok, karry, pasta, ovnret, suppe, salat, wraps,
// æggekage, tærte, gratin, risotto) kombineret med forskellige slags kød/fisk/grønt. Alle kan laves, med rigtige mængder.
(function () {
  if (typeof STD_OPSKRIFTER === 'undefined') return;
  var MAAL = 99999;
  // [navn, ingrediens, gruppe, pris (2 pers.)]
  var P = {
    kylling: ['kylling', '500 g kyllingebryst', 'kød', 28], kyllinglaar: ['kyllingelår', '600 g kyllingelår uden ben', 'kød', 22],
    kalkun: ['kalkun', '500 g kalkunbryst', 'kød', 30], svin: ['svinekød', '500 g svinekød i strimler', 'kød', 24],
    okse: ['oksekød', '400 g oksekød i strimler', 'kød', 40], hakket: ['hakket oksekød', '400 g hakket oksekød', 'kød', 22],
    hakketsvin: ['hakket svinekød', '400 g hakket svinekød', 'kød', 18], bacon: ['bacon', '200 g bacon i tern', 'kød', 12],
    skinke: ['skinke', '200 g skinke i tern', 'kød', 14], polser: ['pølser', '6 pølser', 'kød', 14],
    laks: ['laks', '400 g laksefilet', 'fisk', 45], torsk: ['torsk', '500 g torskefilet', 'fisk', 40], sej: ['sej', '500 g sejfilet', 'fisk', 25],
    rejer: ['rejer', '300 g rejer', 'fisk', 35], tun: ['tun', '2 dåser tun', 'fisk', 14],
    tofu: ['tofu', '400 g tofu', 'veg', 18], kikaerter: ['kikærter', '2 dåser kikærter', 'veg', 10], linser: ['røde linser', '200 g røde linser', 'veg', 8],
    bonner: ['bønner', '2 dåser kidneybønner', 'veg', 10], halloumi: ['halloumi', '250 g halloumi', 'veg', 26], aeg: ['æg', '6 æg', 'veg', 12],
    feta: ['feta', '150 g feta', 'veg', 14], svampe: ['champignon', '400 g champignon', 'veg', 14]
  };
  // [navn, ingrediens, pris]
  var V = {
    broccoli: ['broccoli', '1 broccoli', 6], peberfrugt: ['peberfrugt', '2 peberfrugter', 8], squash: ['squash', '1 squash', 5],
    gulerod: ['gulerødder', '3 gulerødder', 3], spinat: ['spinat', '150 g spinat', 8], aerter: ['ærter', '250 g frosne ærter', 5],
    sukkeraerter: ['sukkerærter', '200 g sukkerærter', 10], blomkaal: ['blomkål', '1 lille blomkål', 7], porre: ['porre', '1 porre', 4],
    kaal: ['spidskål', '¼ spidskål', 4], majs: ['majs', '1 dåse majs', 5], tomat: ['tomater', '300 g cherrytomater', 9],
    groenneb: ['grønne bønner', '250 g grønne bønner', 8], aubergine: ['aubergine', '1 aubergine', 6], soedkart: ['søde kartofler', '2 søde kartofler', 10]
  };
  function navnliste(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' og ' + a[a.length - 1] : a[0] }
  function slug(s) { return s.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }
  var navne = {}; STD_OPSKRIFTER.forEach(function (o) { navne[o.navn.toLowerCase()] = 1 });
  var ud = [];
  var SKAB = '';
  function ny(kat, navn, tid, ing, trin, pris, tags) {
    if (navne[navn.toLowerCase()]) return; navne[navn.toLowerCase()] = 1;
    var t = tags.slice(); if (pris <= 25 && t.indexOf('billig') < 0) t.push('billig'); if (tid <= 25 && t.indexOf('hurtig') < 0) t.push('hurtig');
    // Danske navne (ejeren 4.12.2026: »Skriv på dansk«) – id'et beholdes, så madplaner og favoritter ikke går tabt
    ud.push({ id: 'v-' + slug(navn), kat: kat, navn: navn.replace(/^Bowl med/, 'Skål med').replace(/^Hjertesalatsalat/, 'Hjertesalat'), foto: '', tid: tid, portioner: 4, tags: t, ing: ing, trin: trin, _pris: pris, _t: SKAB });
  }
  var vpar = function (liste) { var r = []; for (var i = 0; i < liste.length; i++) for (var j = i + 1; j < liste.length; j++) r.push([liste[i], liste[j]]); return r };
  var katFor = function (p, kod, fisk, veg) { return P[p][2] === 'fisk' ? fisk : P[p][2] === 'veg' ? veg : kod };
  var vegTag = function (p) { return P[p][2] === 'veg' ? ['vegetar'] : [] };

  // 1) Wok
  SKAB = 'wok';
  var WOKS = [['soja og ingefær', ['3 spsk sojasovs', '1 stk ingefær', '1 fed hvidløg']], ['sød chili', ['4 spsk sød chilisovs', '2 spsk sojasovs']], ['teriyaki', ['4 spsk teriyakisovs']], ['østerssovs', ['3 spsk østerssovs', '1 spsk sojasovs', '1 fed hvidløg']], ['peanutsovs', ['3 spsk peanutbutter', '3 spsk sojasovs', '1 lime']]];
  ['kylling', 'svin', 'okse', 'kalkun', 'rejer', 'tofu'].forEach(function (p) {
    WOKS.forEach(function (w) {
      vpar(['broccoli', 'peberfrugt', 'sukkeraerter', 'gulerod', 'kaal', 'squash']).forEach(function (vv) {
        [['ris', '200 g ris', 'Kog risene.'], ['nudler', '250 g nudler', 'Kog nudlerne.']].forEach(function (b) {
          var n = P[p][0].charAt(0).toUpperCase() + P[p][0].slice(1) + ' i ' + w[0] + ' med ' + V[vv[0]][0] + ', ' + V[vv[1]][0] + ' og ' + b[0];
          ny('Wok', n, 25, [P[p][1], V[vv[0]][1], V[vv[1]][1]].concat(w[1], [b[1], '1 spsk olie']),
            [b[2], p === 'rejer' ? 'Skær grøntsagerne i strimler.' : 'Skær ' + P[p][0] + ' og grøntsager i strimler.', 'Steg ' + P[p][0] + ' ved høj varme i olien i 3–4 min.', 'Tilsæt ' + navnliste([V[vv[0]][0], V[vv[1]][0]]) + ', og steg 3–4 min. mere.', 'Vend ' + w[0] + ' i, og servér med ' + b[0] + '.'],
            P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 8, vegTag(p));
        });
      });
    });
  });
  // 2) Karry
  SKAB = 'karry';
  var KAR = [['gul karry', ['2 tsk karry', '1 dåse kokosmælk'], 'kokosmælken'], ['rød karry', ['2 spsk rød karrypasta', '1 dåse kokosmælk'], 'kokosmælken'], ['grøn karry', ['2 spsk grøn karrypasta', '1 dåse kokosmælk'], 'kokosmælken'], ['tomatkarry', ['2 tsk karry', '1 dåse hakkede tomater', '1 dl madlavningsfløde'], 'tomat og fløde']];
  ['kylling', 'kyllinglaar', 'kalkun', 'svin', 'rejer', 'torsk', 'sej', 'tofu', 'kikaerter', 'linser', 'aeg'].forEach(function (p) {
    KAR.forEach(function (k) {
      ['broccoli', 'peberfrugt', 'spinat', 'squash', 'blomkaal', 'soedkart', 'aubergine', 'sukkeraerter'].forEach(function (v) {
        var n = P[p][0].charAt(0).toUpperCase() + P[p][0].slice(1) + ' i ' + k[0] + ' med ' + V[v][0] + ' og ris';
        var fisk = P[p][2] === 'fisk', aeg = p === 'aeg';
        ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), n, 30, [P[p][1], V[v][1], '1 løg'].concat(k[1], ['200 g ris', '1 spsk olie', 'salt']),
          ['Kog risene.', 'Svits løget i olien' + (k[0] === 'gul karry' || k[0] === 'tomatkarry' ? ' med karry.' : ', og rør karrypastaen i.'),
            aeg ? 'Kog æggene i 8 min., og pil dem.' : fisk ? 'Hæld ' + k[2] + ' ved, og kom ' + V[v][0] + ' i. Kog 6 min.' : 'Tilsæt ' + P[p][0] + (p === 'linser' ? ' og 3 dl vand' : '') + ', og steg eller kog et par minutter.',
            fisk ? 'Kom ' + P[p][0] + ' i, og lad det trække 5 min.' : 'Hæld ' + k[2] + ' ved, kom ' + V[v][0] + (aeg ? ' og de halverede æg' : '') + ' i, og simr 10–15 min.', 'Smag til med salt, og servér med ris.'],
          P[p][3] + V[v][2] + 12, vegTag(p));
      });
    });
  });
  // 3) Pasta
  SKAB = 'pasta';
  var SOV = [['flødesovs', ['2,5 dl madlavningsfløde', '1 fed hvidløg', '30 g parmesan']], ['tomatsovs', ['1 dåse hakkede tomater', '1 løg', '1 tsk oregano']], ['pesto', ['4 spsk pesto', '30 g parmesan']], ['citron og hvidløg', ['1 citron', '2 fed hvidløg', '3 spsk olie']]];
  ['kylling', 'bacon', 'skinke', 'laks', 'rejer', 'tun', 'polser', 'hakket', 'svampe', 'feta', 'kikaerter', 'kalkun'].forEach(function (p) {
    SOV.forEach(function (s) {
      ['broccoli', 'spinat', 'aerter', 'tomat', 'squash', 'peberfrugt', 'groenneb'].forEach(function (v) {
        if (p === 'hakket' && s[0] !== 'tomatsovs') return;
        var n = 'Pasta med ' + P[p][0] + ' og ' + V[v][0] + ' i ' + s[0];
        ny('Pasta & nudler', n, 25, ['300 g pasta', P[p][1], V[v][1]].concat(s[1], ['salt', 'peber']),
          ['Kog pastaen efter pakken' + (['broccoli', 'aerter', 'groenneb'].indexOf(v) >= 0 ? ', og kom ' + V[v][0] + ' i de sidste 3 min.' : '.'),
            P[p][2] === 'veg' && p !== 'svampe' ? 'Varm ' + P[p][0] + ' kort på panden.' : 'Steg ' + P[p][0] + ' på panden' + (P[p][2] === 'fisk' ? ' forsigtigt i 2–3 min.' : ', til det er gennemstegt.'),
            'Tilsæt ' + (s[0] === 'pesto' ? 'pestoen' : s[0] === 'citron og hvidløg' ? 'hvidløg, olie og citronsaft' : 'det til sovsen') + (['spinat', 'tomat', 'squash', 'peberfrugt'].indexOf(v) >= 0 ? ' og ' + V[v][0] : '') + ', og varm det igennem.',
            'Vend pastaen i, og smag til med salt og peber.'],
          P[p][3] + V[v][2] + 10, vegTag(p));
      });
    });
  });
  // 4) Ovnret
  SKAB = 'ovn';
  [['kartofler', '1 kg kartofler'], ['søde kartofler', '1 kg søde kartofler'], ['rodfrugter', '1 kg gulerødder, pastinak og kartofler']].forEach(function (b) {
    ['kylling', 'kyllinglaar', 'laks', 'torsk', 'sej', 'polser', 'halloumi', 'kikaerter', 'kalkun'].forEach(function (p) {
      [['citron og timian', ['1 citron', '1 tsk timian']], ['paprika og hvidløg', ['2 tsk paprika', '2 fed hvidløg']], ['rosmarin', ['1 tsk rosmarin']], ['pesto', ['3 spsk pesto']]].forEach(function (kr) {
        ['broccoli', 'peberfrugt', 'squash', 'tomat', 'groenneb', 'blomkaal'].forEach(function (v) {
          var n = (P[p][2] === 'fisk' ? 'Ovnbagt ' + P[p][0] : P[p][0].charAt(0).toUpperCase() + P[p][0].slice(1) + ' i ovn') + ' med ' + kr[0] + ', ' + V[v][0] + ' og ' + b[0];
          var fisk = P[p][2] === 'fisk', lang = p === 'kyllinglaar';
          ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), n, lang ? 55 : 45, [P[p][1], b[1], V[v][1]].concat(kr[1], ['3 spsk olie', 'salt', 'peber']),
            ['Tænd ovnen på 200 grader.', 'Skær ' + b[0] + ' i både, vend dem i olie og salt, og bag dem i ' + (fisk ? 25 : 15) + ' min.', 'Kom ' + V[v][0] + ' og ' + P[p][0] + ' i fadet, og krydr med ' + kr[0] + ', salt og peber.', 'Bag i ' + (fisk ? '15' : lang ? '35' : '25') + ' min. mere, til det hele er færdigt.'],
            P[p][3] + V[v][2] + 8, vegTag(p));
        });
      });
    });
  });
  // 5) Supper
  SKAB = 'suppe';
  [['Gulerodssuppe', '800 g gulerødder', 6], ['Tomatsuppe', '2 dåser hakkede tomater', 8], ['Kartoffel- og porresuppe', '800 g kartofler og 2 porrer', 8], ['Broccolisuppe', '2 broccoli', 12], ['Blomkålssuppe', '1 blomkål', 8], ['Græskarsuppe', '1 kg græskar', 12], ['Linsesuppe', '200 g røde linser og 2 gulerødder', 8], ['Ærtesuppe', '500 g frosne ærter', 8], ['Squashsuppe', '3 squash', 10], ['Selleri-suppe', '1 knoldselleri', 8], ['Pastinaksuppe', '700 g pastinakker', 10], ['Søde kartoffel-suppe', '800 g søde kartofler', 14]].forEach(function (s) {
    [['kylling', '300 g kyllingebryst', 'Kog kyllingen i suppen de sidste 10 min., og skær den i stykker.', 'kød', 16], ['sprød bacon', '150 g bacon', 'Steg baconen sprød, og drys den over.', 'kød', 10], ['rejer', '200 g rejer', 'Kom rejerne i lige før servering.', 'fisk', 24], ['ristede kikærter', '1 dåse kikærter', 'Rist kikærterne på panden med paprika, og drys dem over.', 'veg', 6], ['ostebrød', '4 skiver brød og 100 g revet ost', 'Rist brød med ost i ovnen, og servér til.', 'veg', 8], ['kødboller', '300 g hakket svinekød, 1 æg og 2 spsk mel', 'Form små kødboller, og kog dem i suppen i 8 min.', 'kød', 14], ['pølser', '4 pølser', 'Kom pølser i skiver i suppen, og varm dem.', 'kød', 10], ['ingefær og kokos', '1 stk ingefær og 1 dåse kokosmælk', 'Kog ingefær med, og blend suppen med kokosmælken.', 'veg', 10]].forEach(function (t) {
      var n = s[0] + ' med ' + t[0];
      ny('Supper', n, 35, [s[1], '1 løg', '1,2 l vand', '2 bouillonterninger', t[1], 'salt', 'peber'],
        ['Skær grøntsagerne i stykker.', 'Svits løget, tilsæt resten med vand og bouillon, og kog i 20 min.', 'Blend suppen, og smag til.', t[2]],
        s[2] + t[4] + 4, t[3] === 'veg' ? ['vegetar'] : []);
    });
  });
  // 6) Salat-skåle
  SKAB = 'salat';
  [['bulgur', '150 g bulgur', 'Kog bulguren efter pakken, og lad den køle af.'], ['quinoa', '150 g quinoa', 'Kog quinoaen efter pakken, og lad den køle af.'], ['pasta', '250 g pasta', 'Kog pastaen, og skyl den kold.'], ['ris', '200 g ris', 'Kog risene, og lad dem køle af.'], ['kartofler', '800 g små kartofler', 'Kog kartoflerne møre, og lad dem køle lidt af.'], ['perlebyg', '150 g perlebyg', 'Kog perlebyggen i 25–30 min., og lad den køle af.']].forEach(function (k) {
    ['kylling', 'laks', 'tun', 'rejer', 'halloumi', 'feta', 'kikaerter', 'aeg', 'kalkun', 'skinke'].forEach(function (p) {
      vpar(['tomat', 'spinat', 'majs', 'peberfrugt', 'groenneb', 'broccoli']).forEach(function (vv) {
        var n = 'Salat med ' + P[p][0] + ', ' + V[vv[0]][0] + ', ' + V[vv[1]][0] + ' og ' + k[0];
        ny('Billigt & sundt', n, 30, [k[1], P[p][1], V[vv[0]][1], V[vv[1]][1], '1 agurk', '1 citron', '3 spsk olie', 'salt'],
          [k[2], (P[p][2] === 'veg' && p !== 'halloumi') || p === 'tun' || p === 'skinke' || p === 'rejer' ? 'Gør ' + P[p][0] + ' klar' + (p === 'aeg' ? ' – kog æggene i 9 min.' : '.') : 'Steg ' + P[p][0] + ', og skær det i stykker.', 'Skær grøntsagerne' + (['broccoli', 'groenneb'].indexOf(vv[0]) >= 0 || ['broccoli', 'groenneb'].indexOf(vv[1]) >= 0 ? ', og kog de grønne kort i 3 min.' : '.'), 'Bland det hele med citron, olie og salt.'],
          P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 8, vegTag(p).concat(['let']));
      });
    });
  });
  // 7) Wraps
  SKAB = 'wraps';
  ['kylling', 'kalkun', 'hakket', 'laks', 'rejer', 'halloumi', 'bonner', 'tun', 'aeg', 'falafel'].forEach(function (p) {
    if (!P[p]) return;
    [['salsa og creme fraiche', ['1 dl salsa', '1 dl creme fraiche']], ['hvidløgsdressing', ['2 dl hvidløgsdressing']], ['hummus', ['200 g hummus']], ['karrydressing', ['2 dl yoghurt', '1 tsk karry']], ['guacamole', ['2 avocadoer', '1 lime']]].forEach(function (d) {
      vpar(['tomat', 'majs', 'peberfrugt', 'spinat']).forEach(function (vv) {
        var n = 'Wraps med ' + P[p][0] + ', ' + V[vv[0]][0] + ' og ' + V[vv[1]][0] + ' (med ' + d[0] + ')';
        ny('Mexicansk & street food', n, 25, ['8 tortillas', P[p][1], V[vv[0]][1], V[vv[1]][1], 'salat'].concat(d[1]),
          [P[p][2] === 'veg' || p === 'tun' || p === 'rejer' ? 'Gør ' + P[p][0] + ' klar.' : 'Steg ' + P[p][0] + ' med salt og peber.', 'Skær grøntsagerne.', d[0] === 'guacamole' ? 'Mos avocado med lime og salt.' : 'Rør dressingen sammen.', 'Varm tortillaerne, fyld dem, og rul dem sammen.'],
          P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 10, vegTag(p));
      });
    });
  });
  // 8) Æggekage / omelet
  SKAB = 'aeg';
  ['bacon', 'skinke', 'polser', 'feta', 'svampe', 'laks', 'rejer', 'halloumi'].forEach(function (p) {
    vpar(['spinat', 'tomat', 'peberfrugt', 'squash', 'aerter', 'porre', 'broccoli']).forEach(function (vv) {
      ['Æggekage', 'Omelet i ovn'].forEach(function (f) {
        var n = f + ' med ' + P[p][0] + ', ' + V[vv[0]][0] + ' og ' + V[vv[1]][0];
        ny('Æg & hurtigt', n, f === 'Æggekage' ? 25 : 35, ['8 æg', '2 dl mælk', P[p][1], V[vv[0]][1], V[vv[1]][1], '1 spsk smør', 'salt', 'peber'],
          f === 'Æggekage' ? ['Pisk æg og mælk med salt og peber.', 'Steg ' + navnliste([P[p][0], V[vv[0]][0], V[vv[1]][0]]) + ' i smør på en stor pande.', 'Hæld æggene over, læg låg på, og steg ved svag varme i 10 min.', 'Servér med rugbrød.']
            : ['Tænd ovnen på 200 grader.', 'Fordel ' + navnliste([P[p][0], V[vv[0]][0], V[vv[1]][0]]) + ' i et smurt fad.', 'Pisk æg, mælk, salt og peber, og hæld det over.', 'Bag i 25 min.'],
          P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 12, vegTag(p));
      });
    });
  });
  // 9) Tærter
  SKAB = 'taerte';
  ['bacon', 'skinke', 'laks', 'kylling', 'feta', 'svampe', 'tun', 'rejer'].forEach(function (p) {
    vpar(['spinat', 'porre', 'broccoli', 'tomat', 'squash', 'peberfrugt', 'aerter']).forEach(function (vv) {
      var n = 'Tærte med ' + P[p][0] + ', ' + V[vv[0]][0] + ' og ' + V[vv[1]][0];
      ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), n, 60, ['1 færdig tærtebund', P[p][1], V[vv[0]][1], V[vv[1]][1], '3 æg', '2 dl mælk', '100 g revet ost', 'salt', 'peber'],
        ['Tænd ovnen på 200 grader.', 'Steg ' + P[p][0] + ' og grøntsagerne kort, og fordel dem i tærtebunden.', 'Pisk æg, mælk, ost, salt og peber, og hæld det over.', 'Bag i 35 min., til tærten er fast.'],
        P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 22, vegTag(p));
    });
  });
  // 10) Risotto
  SKAB = 'risotto';
  ['kylling', 'svampe', 'rejer', 'laks', 'bacon', 'skinke', 'kalkun'].forEach(function (p) {
    ['aerter', 'spinat', 'squash', 'broccoli', 'porre', 'groenneb', 'gulerod'].forEach(function (v) {
      ['parmesan', 'citron'].forEach(function (s) {
        var n = 'Risotto med ' + P[p][0] + ', ' + V[v][0] + ' og ' + s;
        ny('Ris, korn & grød', n, 35, ['250 g risottoris', P[p][1], V[v][1], '1 løg', '1 l bouillon', s === 'parmesan' ? '50 g parmesan' : '1 citron', '1 spsk smør', 'salt'],
          ['Steg ' + P[p][0] + ', og tag det af panden.', 'Svits løg og ris i smør.', 'Tilsæt varm bouillon lidt ad gangen under omrøring i ca. 20 min. Kom ' + V[v][0] + ' i de sidste 5 min.', 'Rør ' + P[p][0] + ' og ' + (s === 'parmesan' ? 'parmesan' : 'citronsaft og -skal') + ' i, og smag til.'],
          P[p][3] + V[v][2] + 14, vegTag(p));
      });
    });
  });
  // 11) Gratin
  SKAB = 'gratin';
  ['kylling', 'skinke', 'laks', 'sej', 'hakket', 'polser', 'kikaerter', 'svampe'].forEach(function (p) {
    [['kartofler', '800 g kartofler i tynde skiver'], ['pasta', '300 g pasta'], ['ris', '200 g kogte ris']].forEach(function (b) {
      ['broccoli', 'porre', 'spinat', 'blomkaal', 'squash', 'aerter'].forEach(function (v) {
        var n = 'Gratin med ' + P[p][0] + ', ' + V[v][0] + ' og ' + b[0];
        ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), n, 50, [P[p][1], b[1], V[v][1], '3 dl madlavningsfløde', '150 g revet ost', 'salt', 'peber'],
          ['Tænd ovnen på 200 grader.', b[0] === 'pasta' ? 'Kog pastaen næsten mør.' : b[0] === 'kartofler' ? 'Kog kartoffelskiverne 5 min.' : 'Brug kogte ris.', 'Steg ' + P[p][0] + ' kort, og bland det med ' + b[0] + ' og ' + V[v][0] + ' i et fad.', 'Hæld fløden over, drys ost på, og bag i 25–30 min.'],
          P[p][3] + V[v][2] + 16, vegTag(p));
      });
    });
  });

  // 12) Slankemad (ejeren 3.12.2026: »find mere slanke mad«, »lav 500 mere«)
  SKAB = 'slank';
  var SLP = { kylling: '400 g kyllingebryst', kalkun: '400 g kalkunbryst', torsk: '500 g torskefilet', sej: '500 g sejfilet', laks: '400 g laksefilet', rejer: '300 g rejer', tun: '2 dåser tun i vand', tofu: '400 g tofu', kikaerter: '2 dåser kikærter', aeg: '6 æg' };
  var SLK = [['citron og dild', ['1 citron', '1 bundt dild']], ['chili og lime', ['1 chili', '2 limefrugter', 'koriander']], ['ingefær og soja', ['1 stk ingefær', '2 spsk sojasovs', '1 fed hvidløg']]];
  var SLB = [['blomkålsris', ['1 blomkål'], 'Riv blomkålen groft, så den ligner ris, og steg den 5 min. på en tør pande.'], ['stor salat', ['1 hjertesalat', '1 agurk', '200 g cherrytomater'], 'Snit salat, agurk og tomater, og fordel det på tallerkenerne.'], ['squashnudler', ['2 squash'], 'Skær squashen i lange tynde strimler, og vend dem 1–2 min. på en varm pande.']];
  function slProt(p) {
    if (p === 'aeg') return 'Kog æggene i 7 min., pil dem, og halvér dem.';
    if (p === 'tun') return 'Hæld vandet fra tunen, og del den i stykker.';
    if (p === 'kikaerter') return 'Skyl kikærterne, og rist dem 5 min. på panden.';
    if (p === 'tofu') return 'Skær tofuen i tern, og steg den gylden på en slip-let-pande.';
    if (p === 'rejer') return 'Steg rejerne 2 min. på panden.';
    if (P[p][2] === 'fisk') return 'Steg ' + P[p][0] + 'en 3–4 min. på hver side, eller bag den ved 200 grader i 15 min.';
    return 'Skær ' + P[p][0] + ' i strimler, og steg det gennem på en slip-let-pande med lidt olie.';
  }
  Object.keys(SLP).forEach(function (p) {
    SLK.forEach(function (k) {
      SLB.forEach(function (b) {
        vpar(['broccoli', 'sukkeraerter', 'spinat', 'peberfrugt']).forEach(function (vv) {
          var n = 'Let ' + P[p][0] + ' med ' + k[0] + ', ' + V[vv[0]][0] + ' og ' + V[vv[1]][0] + ' på ' + b[0];
          ny('Slankemad', n, 25, [SLP[p], V[vv[0]][1], V[vv[1]][1]].concat(b[1], k[1], ['1 tsk olie', 'salt', 'peber']),
            [b[2], slProt(p), 'Steg ' + navnliste([V[vv[0]][0], V[vv[1]][0]]) + ' kort, så det stadig er sprødt.', 'Smag til med ' + k[0] + ', salt og peber, og læg det hele på ' + ({ 'blomkålsris': 'blomkålsrisen', 'stor salat': 'salaten', 'squashnudler': 'squashnudlerne' })[b[0]] + '.'],
            P[p][3] + V[vv[0]][2] + V[vv[1]][2] + (b[0] === 'stor salat' ? 14 : 8), ['let'].concat(vegTag(p)));
        });
      });
    });
  });

  // 13) Billige retter (ejeren 3.12.2026: »lav 500 mere bilige retter«)
  SKAB = 'billig';
  var BP = ['hakketsvin', 'polser', 'aeg', 'linser', 'bonner', 'kikaerter', 'tun', 'kyllinglaar', 'bacon'];
  var BV = ['gulerod', 'kaal', 'porre', 'aerter', 'majs', 'blomkaal'];
  function bStart(p) {
    if (p === 'aeg') return 'Kog æggene i 8 min., pil dem, og halvér dem.';
    if (p === 'tun') return 'Hæld vandet fra tunen.';
    if (P[p][2] === 'veg') return 'Skyl ' + P[p][0] + ' i en sigte.';
    return 'Brun ' + P[p][0] + ' i en gryde med lidt olie.';
  }
  BP.forEach(function (p) {
    vpar(BV).forEach(function (vv) {
      var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]), stor = P[p][0].charAt(0).toUpperCase() + P[p][0].slice(1);
      // a) Tomatgryde med ris eller kartofler
      [['ris', '200 g ris', 'Kog risene.'], ['kartofler', '1 kg kartofler', 'Kog kartoflerne.']].forEach(function (b) {
        ny('Billigt & sundt', 'Billig tomatgryde med ' + P[p][0] + ', ' + vn + ' – med ' + b[0], 35, [P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg', '1 dåse hakkede tomater', '2 dl bouillon', '1 tsk paprika', b[1], '1 spsk olie', 'salt', 'peber'],
          [b[2], bStart(p), (P[p][2] === 'kød' ? 'Tilsæt løg, ' : 'Svits løg i olien, og tilsæt ') + vn + '. Steg 3 min.', 'Hæld tomat, bouillon og paprika ved, og simr 15 min.' + (p === 'aeg' || p === 'tun' ? ' Kom ' + P[p][0] + ' i til sidst.' : ''), 'Smag til, og servér med ' + b[0] + '.'],
          P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 8, ['billig'].concat(vegTag(p)));
      });
      // b) Pande med stegte kartofler
      ny('Billigt & sundt', stor + ' på panden med stegte kartofler, ' + vn, 30, [P[p][1], '800 g kogte kartofler', V[vv[0]][1], V[vv[1]][1], '1 løg', '2 spsk olie', 'salt', 'peber', 'persille'],
        ['Skær de kogte kartofler i tern, og steg dem gyldne i olien.', bStart(p).replace('i en gryde ', 'på panden '), 'Tilsæt løg og ' + vn + ', og steg 5 min.', 'Vend det hele sammen, smag til, og drys persille over.'],
        P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 6, ['billig'].concat(vegTag(p)));
      // c) Suppe
      ny('Supper', 'Billig suppe med ' + P[p][0] + ', ' + vn, 35, [P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg', '2 kartofler', '1,2 l bouillon', '1 tsk timian', 'brød'],
        [bStart(p), 'Tilsæt løg, kartofler i tern og ' + vn + '.', 'Hæld bouillon og timian ved, og kog 20 min.', 'Smag til, og servér med brød.'],
        P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 8, ['billig'].concat(vegTag(p)));
    });
  });

  // 14) Ovnfad, 15) Bowls, 16) Pastasalat (ejeren 3.12.2026: »jeg vil gerne have 10000 opskrifter i det hele«)
  function stor(t) { return t.charAt(0).toUpperCase() + t.slice(1) }
  SKAB = 'ovnfad';
  var OK = [['rosmarin og hvidløg', ['1 tsk rosmarin', '3 fed hvidløg']], ['paprika og chili', ['2 tsk paprika', '1 tsk chiliflager']], ['citron og timian', ['1 citron', '1 tsk timian']]];
  ['kylling', 'kyllinglaar', 'laks', 'torsk', 'polser', 'svin', 'kalkun', 'halloumi', 'kikaerter', 'tofu'].forEach(function (p) {
    vpar(['broccoli', 'peberfrugt', 'squash', 'gulerod', 'blomkaal', 'soedkart', 'tomat', 'porre']).forEach(function (vv) {
      OK.forEach(function (k) {
        var fisk = P[p][2] === 'fisk', vn = navnliste([V[vv[0]][0], V[vv[1]][0]]);
        ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), 'Ovnfad med ' + P[p][0] + ', ' + vn + ' – ' + k[0], 45, [P[p][1], V[vv[0]][1], V[vv[1]][1], '600 g kartofler', '1 rødløg', '3 spsk olie'].concat(k[1], ['salt', 'peber']),
          ['Tænd ovnen på 200 grader.', 'Skær kartofler, løg, ' + vn + ' i stykker, og vend dem i olie, ' + k[0] + ', salt og peber i et stort fad.', 'Bag i 20 min.', 'Læg ' + P[p][0] + ' ovenpå, og bag ' + (fisk ? '15' : '20–25') + ' min. mere, til det hele er gennemstegt.'],
          P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 10, vegTag(p));
      });
    });
  });
  SKAB = 'bowl';
  var BB = [['ris', '200 g ris', 'Kog risene.'], ['bulgur', '200 g bulgur', 'Kog bulguren.'], ['couscous', '200 g couscous', 'Hæld kogende vand over couscousen, og lad den stå 5 min.'], ['nudler', '250 g nudler', 'Kog nudlerne, og skyl dem kolde.']];
  var BD = [['yoghurt-hvidløgsdressing', ['2 dl yoghurt', '1 fed hvidløg'], 'Rør yoghurt og hvidløg.'], ['soja-limedressing', ['3 spsk sojasovs', '1 lime', '1 tsk sesamolie'], 'Rør soja, limesaft og sesamolie.'], ['tahin-citrondressing', ['3 spsk tahin', '1 citron'], 'Rør tahin og citronsaft med lidt vand.']];
  ['kylling', 'kalkun', 'okse', 'svin', 'laks', 'rejer', 'tun', 'tofu', 'kikaerter', 'halloumi', 'aeg', 'feta'].forEach(function (p) {
    BB.forEach(function (b) {
      vpar(['broccoli', 'gulerod', 'spinat', 'majs', 'tomat', 'kaal']).forEach(function (vv) {
        BD.forEach(function (d) {
          var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]);
          ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), 'Bowl med ' + P[p][0] + ' og ' + b[0] + ', ' + vn + ' – ' + d[0], 30, [P[p][1], b[1], V[vv[0]][1], V[vv[1]][1]].concat(d[1], ['1 spsk olie', 'salt']),
            [b[2], p === 'aeg' ? 'Kog æggene i 7 min., og halvér dem.' : p === 'tun' || p === 'feta' ? 'Del ' + P[p][0] + ' i stykker.' : 'Steg ' + P[p][0] + ' gyldent i olien.', 'Skær ' + vn + ' i små stykker.' + (vv.indexOf('broccoli') >= 0 || vv.indexOf('majs') >= 0 ? ' Steg ' + (vv.indexOf('broccoli') >= 0 ? 'broccolien' : 'majsen') + ' kort på panden.' : ''), d[2], 'Fordel ' + b[0] + ', grønt og ' + P[p][0] + ' i skåle, og hæld dressingen over.'],
            P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 8, vegTag(p));
        });
      });
    });
  });
  SKAB = 'pastasalat';
  ['kylling', 'skinke', 'tun', 'rejer', 'laks', 'feta', 'bacon', 'kikaerter', 'aeg', 'halloumi'].forEach(function (p) {
    vpar(['tomat', 'majs', 'aerter', 'peberfrugt', 'spinat', 'broccoli']).forEach(function (vv) {
      [['pesto', ['3 spsk pesto', '2 spsk olivenolie']], ['creme fraiche og purløg', ['2 dl creme fraiche 9 %', 'purløg']], ['citron og olivenolie', ['1 citron', '3 spsk olivenolie']]].forEach(function (d) {
        var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]);
        ny('Pasta & nudler', 'Pastasalat med ' + P[p][0] + ', ' + vn + ' – ' + d[0], 25, ['300 g pasta', P[p][1], V[vv[0]][1], V[vv[1]][1]].concat(d[1], ['salt', 'peber']),
          ['Kog pastaen, og skyl den kold.', p === 'aeg' ? 'Kog æggene i 8 min., og skær dem i både.' : /tun|feta|skinke/.test(p) ? 'Del ' + P[p][0] + ' i stykker.' : 'Steg ' + P[p][0] + ', og lad det køle af.', 'Skær ' + vn + ' i små stykker.' + (vv.indexOf('broccoli') >= 0 || vv.indexOf('aerter') >= 0 ? ' Kog ' + navnliste(vv.filter(function (x) { return x === 'broccoli' || x === 'aerter' }).map(function (x) { return V[x][0] })) + ' 2 min. først.' : ''), 'Vend det hele med ' + d[0] + ', og smag til med salt og peber.'],
          P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 8, vegTag(p));
      });
    });
  });

  // 17) Forretter, desserter og bagværk (ejeren 3.12.2026: »der mangler forretter og desserter og bagværk – find mange, 500«)
  SKAB = 'forret';
  var FH = [['rejer', '200 g rejer', 26], ['røget laks', '150 g røget laks', 30], ['serranoskinke', '100 g serranoskinke', 24], ['mozzarella', '2 kugler mozzarella', 18], ['gedeost', '150 g gedeost', 22], ['avocado', '2 avocadoer', 14], ['rødbeder og feta', '3 kogte rødbeder og 100 g feta', 16], ['kyllingebryst', '250 g kyllingebryst', 16]];
  var FF = [['melon', '¼ melon'], ['pære', '2 pærer'], ['appelsin', '2 appelsiner'], ['granatæble', '1 granatæble'], ['æble', '2 æbler'], ['asparges', '1 bundt grønne asparges']];
  var FD = [['honning-sennepsdressing', ['1 spsk honning', '1 spsk sennep', '3 spsk olie', '1 spsk eddike']], ['citrondressing', ['1 citron', '3 spsk olivenolie']], ['balsamico', ['2 spsk balsamico', '2 spsk olivenolie']]];
  FH.forEach(function (h) {
    FF.forEach(function (f) {
      FD.forEach(function (d) {
        ny('Forretter', 'Forretssalat med ' + h[0] + ', ' + f[0] + ' og ' + d[0], 15, [h[1], f[1], '100 g rucola eller salat', '2 spsk ristede nødder eller kerner'].concat(d[1], ['salt', 'peber']),
          [h[0] === 'kyllingebryst' ? 'Steg kyllingen, og skær den i tynde skiver.' : f[0] === 'asparges' ? 'Kog aspargesene 2 min., og køl dem i koldt vand.' : 'Skær ' + h[0] + ' i passende stykker.', 'Skær ' + f[0] + ' i tynde skiver eller både' + (f[0] === 'granatæble' ? ' (tag kernerne ud af granatæblet)' : '') + '.', 'Rør dressingen af ' + navnliste(d[1]) + '.', 'Anret salaten på 4 små tallerkener med ' + h[0] + ' og ' + f[0] + ', dryp med dressing, og drys nødder over.'],
          h[2] + 10, h[0] === 'mozzarella' || h[0] === 'gedeost' || h[0] === 'avocado' || h[0] === 'rødbeder og feta' ? ['vegetar', 'let'] : ['let']);
      });
    });
  });
  var CA = [['tomat', '3 tomater', 'Skær tomaterne i små tern.'], ['svampe', '200 g champignon', 'Steg svampene i lidt smør.'], ['ricotta', '200 g ricotta', ''], ['røget laks', '150 g røget laks', ''], ['serranoskinke', '100 g serranoskinke', ''], ['gedeost', '150 g gedeost', ''], ['avocado', '2 avocadoer', 'Mos avocadoen med salt.'], ['rejer', '200 g rejer', '']];
  var CB = [['basilikum', 'basilikum'], ['pesto', '3 spsk pesto'], ['honning', '2 spsk honning'], ['citron', '1 citron'], ['rødløg', '1 rødløg'], ['rucola', '50 g rucola']];
  CA.forEach(function (a) {
    CB.forEach(function (b) {
      ny('Forretter', 'Crostini med ' + a[0] + ' og ' + b[0], 20, ['1 baguette', '3 spsk olivenolie', '1 fed hvidløg', a[1], b[1], 'salt', 'peber'],
        ['Skær baguetten i skiver, dryp med olie, og rist dem ved 220 grader i 6 min.', 'Gnid de varme skiver med hvidløg.', (a[2] ? a[2] + ' ' : '') + 'Fordel ' + a[0] + ' på brødet.', 'Kom ' + b[0] + ' ovenpå, og smag til med salt og peber.'],
        18, /tomat|svampe|ricotta|gedeost|avocado/.test(a[0]) ? ['vegetar'] : []);
    });
  });
  SKAB = 'dessert';
  var DF = [['jordbær', '400 g jordbær', 20], ['hindbær', '300 g hindbær', 22], ['blåbær', '300 g blåbær', 22], ['kirsebær', '1 glas kirsebær', 16], ['æble', '4 æbler', 8], ['pære', '4 pærer', 10], ['mango', '2 mangoer', 16], ['banan', '3 bananer', 6], ['appelsin', '3 appelsiner', 8], ['passionsfrugt', '6 passionsfrugter', 18]];
  var DK = [['makroner', '100 g makroner'], ['kammerjunkere', '100 g kammerjunkere'], ['havrecrumble', '100 g havregryn, 50 g smør og 2 spsk sukker']];
  var DC = [['vaniljecreme', ['2,5 dl vaniljecreme', '2,5 dl piskefløde'], 'Pisk fløden, og vend vaniljecremen i.'], ['skyrcreme', ['4 dl vaniljeskyr', '1 dl piskefløde'], 'Pisk fløden let, og vend skyren i.'], ['mascarponecreme', ['250 g mascarpone', '2 dl piskefløde', '2 spsk sukker'], 'Pisk mascarpone, fløde og sukker luftigt.']];
  DF.forEach(function (f) {
    DK.forEach(function (k) {
      DC.forEach(function (c) {
        ny('Kage & dessert', stor(f[0]) + 'trifli med ' + k[0] + ' og ' + c[0], 20, [f[1], k[1]].concat(c[1]),
          [/æble|pære/.test(f[0]) ? 'Skær frugten i tern, og kog den 5 min. med 2 spsk sukker. Lad den køle af.' : 'Skær frugten i mindre stykker.', k[0] === 'havrecrumble' ? 'Rist havregryn, smør og sukker gyldent på en pande, og lad det køle af.' : 'Knus ' + k[0] + ' groft.', c[2], 'Læg ' + k[0] + ', frugt og ' + c[0] + ' i lag i glas, og pynt med frugt.'],
          f[2] + 14, ['vegetar']);
      });
    });
    [['Panna cotta', ['5 dl fløde', '60 g sukker', '3 blade husblas', '1 vaniljestang'], ['Udblød husblasen.', 'Varm fløde, sukker og vanilje, og smelt husblasen i.', 'Hæld i glas, og stil koldt i 4 timer.']], ['Is-parfait', ['4 æggeblommer', '100 g sukker', '4 dl piskefløde'], ['Pisk blommer og sukker hvidt.', 'Pisk fløden, og vend den i.', 'Frys i en form i 6 timer.']], ['Crêpes', ['3 æg', '2 dl mel', '4 dl mælk', '30 g smør', '2 spsk sukker'], ['Rør en tynd pandekagedej.', 'Steg tynde crêpes.', 'Fold dem i trekanter.']]].forEach(function (t) {
      ny('Kage & dessert', t[0] + ' med ' + f[0], t[0] === 'Crêpes' ? 30 : 30, t[1].concat([f[1]]), t[2].concat(['Servér med ' + f[0] + (/æble|pære/.test(f[0]) ? ' kogt med lidt sukker og kanel' : '') + '.']), f[2] + (t[0] === 'Crêpes' ? 10 : 22), ['vegetar']);
    });
  });
  SKAB = 'bag';
  var BF = [['blåbær', '150 g blåbær'], ['hindbær', '150 g hindbær'], ['banan', '2 modne bananer'], ['æble og kanel', '2 æbler og 1 tsk kanel'], ['chokoladestykker', '150 g chokoladestykker'], ['citron', '2 citroner'], ['appelsin', '1 appelsin'], ['hasselnødder', '100 g hasselnødder'], ['kokos', '75 g kokosmel'], ['kirsebær', '150 g kirsebær']];
  BF.forEach(function (f) {
    [['vanilje', '1 tsk vanilje'], ['chokolade', '3 spsk kakao']].forEach(function (b) {
      [['', [], ''], ['glasur', ['150 g flormelis'], 'Rør flormelis med lidt vand, og kom det på de kolde muffins.'], ['crumble', ['50 g mel', '40 g smør', '40 g sukker'], 'Smuldr mel, smør og sukker, og drys det på før bagning.']].forEach(function (t) {
        ny('Bagning & kager', stor(b[0]) + 'muffins med ' + f[0] + (t[0] ? ' og ' + t[0] : ''), 35, ['2 æg', '150 g sukker', '100 g smør', '1,5 dl mælk', '250 g hvedemel', '2 tsk bagepulver', b[1], f[1]].concat(t[1]),
          ['Tænd ovnen på 200 grader.', 'Pisk æg og sukker, og rør smeltet smør, mælk, mel, bagepulver og ' + b[0] + ' i.', 'Vend ' + f[0] + ' forsigtigt i, og fordel dejen i 12 forme.' + (t[0] === 'crumble' ? ' ' + t[2] : ''), 'Bag i 18–20 min.' + (t[0] === 'glasur' ? ' ' + t[2] : '')],
          16, ['vegetar']);
      });
    });
    [['Kage i bradepande', 'Pisk 4 æg og 250 g sukker, rør 250 g smeltet smør, 2 dl mælk, 350 g mel og 3 tsk bagepulver i, og vend ', 'Bag i en bradepande ved 180 grader i 25–30 min.'], ['Sandkage', 'Rør 200 g smør og 200 g sukker, rør 4 æg, 200 g mel og 1 tsk bagepulver i, og vend ', 'Bag i en aflang form ved 175 grader i 50 min.']].forEach(function (k) {
      ny('Bagning & kager', k[0] + ' med ' + f[0], 50, ['4 æg', '250 g sukker', '250 g smør', '350 g hvedemel', '3 tsk bagepulver', '2 dl mælk', f[1]], ['Tænd ovnen.', k[1] + f[0] + ' i dejen.', k[2], 'Lad kagen køle af før den skæres.'], 24, ['vegetar']);
    });
  });
  vpar(['chokoladestykker', 'hasselnødder', 'kokos', 'citron', 'appelsin', 'blåbær', 'banan', 'æble og kanel']).forEach(function (vv) {
    var fx = {}; BF.forEach(function (f) { fx[f[0]] = f[1] });
    ny('Bagning & kager', 'Småkager med ' + vv[0] + ' og ' + vv[1], 30, ['125 g smør', '100 g brun farin', '50 g sukker', '1 æg', '200 g hvedemel', '1 tsk bagepulver', fx[vv[0]], fx[vv[1]]],
      ['Tænd ovnen på 180 grader.', 'Rør smør, farin og sukker, og rør ægget i.', 'Rør mel, bagepulver, ' + vv[0] + ' og ' + vv[1] + ' i.', 'Sæt klatter på bagepapir, og bag i 10–12 min.'], 14, ['vegetar']);
  });

  // 18) Gryder, 19) Fyldte grøntsager, 20) Spyd, 21) Bøffer og frikadeller (ejeren 4.12.2026: »Find 4000 opskrifter mere«)
  SKAB = 'gryde';
  var GS = [['tomat og paprika', ['1 dåse hakkede tomater', '2 tsk paprika', '2 dl bouillon'], 'Hæld tomat, paprika og bouillon ved'], ['fløde og sennep', ['2 dl madlavningsfløde', '1 spsk grov sennep', '1 dl bouillon'], 'Hæld fløde, sennep og bouillon ved'],
    ['kokos og karry', ['1 dåse kokosmælk', '2 tsk karry'], 'Rør karry i, og hæld kokosmælken ved'], ['champignon og fløde', ['250 g champignon', '2 dl madlavningsfløde', '1 dl bouillon'], 'Steg svampene med, og hæld fløde og bouillon ved'],
    ['rodfrugter og timian', ['2 pastinakker', '1 tsk timian', '4 dl bouillon'], 'Kom pastinakker i tern og timian i, og hæld bouillonen ved']];
  var GB = [['ris', '300 g ris', 'Kog risene.'], ['kartoffelmos', '1 kg kartofler og 2 dl mælk', 'Kog kartoflerne, og mos dem med mælken.'], ['pasta', '400 g pasta', 'Kog pastaen.'], ['brød', '1 groft brød', 'Skær brødet i skiver.']];
  ['kylling', 'kyllinglaar', 'okse', 'svin', 'kalkun', 'kikaerter', 'linser', 'bonner'].forEach(function (p) {
    GS.forEach(function (g) {
      vpar(['gulerod', 'porre', 'peberfrugt', 'squash', 'blomkaal', 'groenneb']).forEach(function (vv) {
        GB.forEach(function (b) {
          var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]), kod = P[p][2] === 'kød';
          ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), 'Gryde med ' + P[p][0] + ' i ' + g[0] + ', ' + vn + ' – med ' + b[0], kod ? 45 : 35, [P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg', '2 fed hvidløg', '1 spsk olie'].concat(g[1], [b[1], 'salt', 'peber']),
            [kod ? 'Brun ' + P[p][0] + ' i olien i en gryde, og tag det op.' : 'Skyl ' + P[p][0] + ' i en sigte.', 'Svits løg, hvidløg, ' + vn + ' i gryden.', g[2] + (kod ? ', og kom kødet tilbage' : ', og kom ' + P[p][0] + ' i') + '.', 'Læg låg på, og simr ' + (kod ? '25' : '15') + ' min. Smag til med salt og peber.', b[2] + ' Servér gryden med ' + b[0] + '.'],
            P[p][3] + V[vv[0]][2] + V[vv[1]][2] + (b[0] === 'brød' ? 20 : 10) + (g[0] === 'kokos og karry' ? 10 : 6), vegTag(p));
        });
      });
    });
  });
  SKAB = 'fyldt';
  [['peberfrugter', '4 store peberfrugter', 'Skær toppen af peberfrugterne, og tag kernerne ud.', 30], ['squash', '2 store squash', 'Halvér squashen på langs, og skrab kernerne ud.', 30], ['bagekartofler', '4 store bagekartofler', 'Bag kartoflerne ved 200 grader i 45 min., flæk dem, og skrab lidt af indmaden ud.', 60]].forEach(function (c) {
    ['hakket', 'hakketsvin', 'kylling', 'kalkun', 'kikaerter', 'bonner', 'tun', 'feta'].forEach(function (p) {
      vpar(['majs', 'spinat', 'tomat', 'porre', 'squash']).forEach(function (vv) {
        if (c[0] === 'squash' && vv.indexOf('squash') >= 0) return;
        [['ost', '100 g revet ost'], ['mozzarella', '1 kugle mozzarella']].forEach(function (o) {
          var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]);
          ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), 'Fyldte ' + c[0] + ' med ' + P[p][0] + ', ' + vn + ' – gratineret med ' + o[0], c[3] + 20, [c[1], P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg', '1 tsk oregano', o[1], 'salt', 'peber'],
            [c[2], P[p][2] === 'kød' ? 'Brun ' + P[p][0] + ' med hakket løg.' : 'Svits løget, og kom ' + P[p][0] + ' i.', 'Rør ' + vn + ' i sammen med oregano, og smag til.', 'Fyld ' + c[0] + ' med blandingen, og kom ' + o[0] + ' ovenpå.', 'Bag ved 200 grader i 20–25 min.'],
            P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 14, vegTag(p));
        });
      });
    });
  });
  SKAB = 'spyd';
  var SM = [['citron og oregano', ['1 citron', '1 tsk oregano', '2 spsk olie']], ['teriyaki', ['4 spsk teriyakisovs']], ['barbecue', ['4 spsk barbecuesovs']], ['yoghurt og tandoori', ['1 dl yoghurt', '2 tsk tandoorikrydderi']]];
  var ST = [['ris', '300 g ris', 'Kog risene.'], ['pitabrød og tzatziki', '4 pitabrød og 2 dl tzatziki', 'Varm pitabrødene.'], ['kartoffelbåde', '1 kg kartofler', 'Skær kartoflerne i både, og bag dem ved 220 grader i 35 min.']];
  ['kylling', 'kalkun', 'svin', 'okse', 'laks', 'rejer', 'halloumi', 'tofu'].forEach(function (p) {
    SM.forEach(function (m) {
      ST.forEach(function (t) {
        vpar(['peberfrugt', 'squash', 'tomat', 'aubergine', 'porre']).forEach(function (vv) {
          var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]);
          ny(katFor(p, 'Kød & fars', 'Fisk', 'Grønt & vegetar'), stor(P[p][0]) + 'spyd med ' + m[0] + ', ' + vn + ' – med ' + t[0], 40, [P[p][1].replace(' i strimler', ' i tern'), V[vv[0]][1], V[vv[1]][1], '1 rødløg', t[1]].concat(m[1], ['salt', 'peber', 'grillspyd']),
            [t[2], 'Skær ' + navnliste([P[p][0], V[vv[0]][0], V[vv[1]][0], 'rødløg']) + ' i store stykker, og vend det i ' + m[0] + '.', 'Sæt det skiftevis på spyd.', 'Steg eller grill spyddene ' + (P[p][2] === 'fisk' ? '6–8' : '10–12') + ' min., og vend dem undervejs.', 'Servér med ' + t[0] + '.'],
            P[p][3] + V[vv[0]][2] + V[vv[1]][2] + (t[0] === 'ris' ? 6 : 14), vegTag(p));
        });
      });
    });
  });
  SKAB = 'boef';
  var BK = [['persille og løg', ['1 løg', 'persille']], ['chili og lime', ['1 chili', '1 lime']], ['karry', ['2 tsk karry', '1 løg']], ['feta og oregano', ['75 g feta', '1 tsk oregano']]];
  var BT = [['kartofler og brun sovs', ['1 kg kartofler', '4 dl brun sovs']], ['kartoffelsalat', ['1 kg nye kartofler', '1 dl creme fraiche', '1 rødløg']], ['ris og tzatziki', ['300 g ris', '2 dl tzatziki']], ['pasta og tomatsovs', ['400 g pasta', '1 dåse hakkede tomater']]];
  [['hakketsvin', 'Frikadeller'], ['hakket', 'Bøffer'], ['kylling', 'Kyllingefrikadeller'], ['kalkun', 'Kalkunbøffer']].forEach(function (f) {
    BK.forEach(function (k) {
      BT.forEach(function (t) {
        ['gulerod', 'aerter', 'groenneb', 'broccoli', 'kaal'].forEach(function (v) {
          var fars = f[0] === 'kylling' ? '500 g hakket kylling' : f[0] === 'kalkun' ? '500 g hakket kalkun' : P[f[0]][1].replace('400 g', '500 g');
          ny('Kød & fars', f[1] + ' med ' + k[0] + ' – med ' + t[0] + ' og ' + V[v][0], 40, [fars, '1 æg', '3 spsk havregryn eller rasp', '1 dl mælk'].concat(k[1], t[1], [V[v][1], 'salt', 'peber']),
            ['Rør farsen med æg, havregryn, mælk og ' + k[0] + '. Smag til med salt og peber.', 'Form ' + f[1].toLowerCase() + ', og steg dem 4–5 min. på hver side, til de er gennemstegte.', 'Lav ' + t[0] + (t[0] === 'kartoffelsalat' ? ': kog kartoflerne, og vend dem i creme fraiche og løg.' : ' imens.'), 'Kog eller damp ' + V[v][0] + ' i 4 min.', 'Servér det hele sammen.'],
            22 + V[v][2] + 10, []);
        });
      });
    });
  });

  // 22–25) Udenlandske retter, bagværk, billige retter og slankemad (ejeren 4.12.2026: »Find 6000 opskrifter mere – udenlandske og bagværk og billigretter og slankemad«)
  SKAB = 'land';
  var LA = [
    ['Indien', 'Indisk', ['2 tsk garam masala', '1 stk ingefær', '1 dl yoghurt'], 'garam masala og ingefær', 'ris', '300 g basmatiris'],
    ['Thailand', 'Thai', ['2 spsk rød karrypasta', '1 dåse kokosmælk', '1 spsk fiskesovs'], 'rød karrypasta og kokosmælk', 'jasminris', '300 g jasminris'],
    ['Mexicansk & street food', 'Mexicansk', ['2 tsk spidskommen', '1 tsk chili', '1 lime'], 'spidskommen, chili og lime', 'tortillas', '8 tortillas'],
    ['Italien', 'Italiensk', ['1 dåse hakkede tomater', 'basilikum', '30 g parmesan'], 'tomat, basilikum og parmesan', 'pasta', '400 g pasta'],
    ['Grækenland', 'Græsk', ['1 citron', '1 tsk oregano', '100 g feta'], 'citron, oregano og feta', 'pitabrød', '4 pitabrød'],
    ['Marokko', 'Marokkansk', ['2 tsk ras el hanout', '50 g tørrede abrikoser', '2 dl bouillon'], 'ras el hanout og abrikoser', 'couscous', '250 g couscous'],
    ['Japan', 'Japansk', ['3 spsk sojasovs', '2 spsk mirin eller honning', '1 stk ingefær'], 'soja, mirin og ingefær', 'ris', '300 g ris'],
    ['Korea', 'Koreansk', ['2 spsk gochujang', '2 spsk sojasovs', '1 spsk sesamolie'], 'gochujang og sesam', 'ris', '300 g ris'],
    ['Kinesisk', 'Kinesisk', ['3 spsk hoisinsovs', '2 spsk sojasovs', '2 fed hvidløg'], 'hoisin, soja og hvidløg', 'nudler', '300 g ægnudler'],
    ['Mellemøsten', 'Mellemøstlig', ['2 tsk spidskommen', '3 spsk tahin', '1 citron'], 'spidskommen og tahin', 'bulgur', '250 g bulgur'],
    ['Frankrig', 'Fransk', ['1 spsk dijonsennep', '2 dl madlavningsfløde', '1 tsk estragon'], 'dijonsennep og estragon', 'kartofler', '1 kg kartofler'],
    ['Spanien', 'Spansk', ['2 tsk røget paprika', '3 fed hvidløg', '1 dåse hakkede tomater'], 'røget paprika og hvidløg', 'ris', '300 g ris'],
    ['USA', 'Amerikansk', ['3 spsk barbecuesovs', '1 tsk paprika', '1 spsk brun farin'], 'barbecuesovs og paprika', 'majsbrød eller brød', '1 brød'],
    ['Vietnam', 'Vietnamesisk', ['2 stængler citrongræs', '2 spsk fiskesovs', '1 lime'], 'citrongræs, fiskesovs og lime', 'risnudler', '250 g risnudler']];
  var LF = [['gryde', 'Simr under låg i 20 min.'], ['pande', 'Steg det hele 5–8 min. ved god varme.'], ['ovnfad', 'Kom det i et fad, og bag ved 200 grader i 25 min.']];
  LA.forEach(function (l) {
    ['kylling', 'kyllinglaar', 'okse', 'svin', 'rejer', 'laks', 'kikaerter', 'tofu'].forEach(function (p) {
      vpar(['peberfrugt', 'squash', 'broccoli', 'gulerod', 'spinat']).forEach(function (vv) {
        LF.forEach(function (f) {
          var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]);
          ny(l[0], l[1] + ' ' + f[0] + ' med ' + P[p][0] + ', ' + vn + ' – med ' + l[4], f[0] === 'pande' ? 25 : 40, [P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg', '1 spsk olie'].concat(l[2], [l[5], 'salt']),
            [l[4] === 'tortillas' || l[4] === 'pitabrød' || /brød/.test(l[4]) ? 'Varm ' + l[4] + ' lige før servering.' : 'Kog ' + l[4] + ' efter pakken.', (P[p][2] === 'veg' ? 'Steg ' : 'Brun ') + P[p][0] + ' med løget i olien.', 'Tilsæt ' + vn + ', og krydr med ' + l[3] + '.', f[1], 'Smag til med salt, og servér med ' + l[4] + '.'],
            P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 12, vegTag(p).concat(['udenlandsk']));
        });
      });
    });
  });
  SKAB = 'bag2';
  var KS = [['vanilje', '1 tsk vanilje'], ['citron', '2 citroner (skal og saft)'], ['appelsin', '1 appelsin (skal og saft)'], ['chokolade', '3 spsk kakao og 100 g chokolade'], ['kanel', '2 tsk kanel'], ['kardemomme', '2 tsk kardemomme'], ['æble', '3 æbler i tern'], ['banan', '3 modne bananer'], ['blåbær', '200 g blåbær'], ['hindbær', '200 g hindbær'], ['rabarber', '300 g rabarber'], ['gulerod', '3 revne gulerødder'], ['kokos', '100 g kokosmel'], ['mandel', '100 g hakkede mandler'], ['hasselnød', '100 g hakkede hasselnødder']];
  var KT = [['', [], ''], ['glasur', ['200 g flormelis'], ' Rør flormelis med lidt vand eller saft, og hæld det over den kolde kage.'], ['flødeostcreme', ['200 g flødeost', '75 g flormelis'], ' Rør flødeost og flormelis, og smør det på den kolde kage.'], ['chokoladeovertræk', ['150 g chokolade'], ' Smelt chokoladen, og smør den over kagen.']];
  [['Sandkage', 'Rør 200 g smør og 200 g sukker, rør 4 æg i et ad gangen, og rør 200 g mel og 1 tsk bagepulver i.', 'Bag i en aflang form ved 175 grader i 50 min.'], ['Kage i bradepande', 'Pisk 4 æg og 250 g sukker, og rør 250 g smeltet smør, 2 dl mælk, 350 g mel og 3 tsk bagepulver i.', 'Bag i en bradepande ved 180 grader i 25–30 min.'], ['Kage i springform', 'Pisk 3 æg og 200 g sukker luftigt, og rør 150 g smeltet smør, 1 dl mælk, 250 g mel og 2 tsk bagepulver i.', 'Bag i en springform ved 175 grader i 40 min.'], ['Muffinskage i forme', 'Pisk 2 æg og 150 g sukker, og rør 100 g smør, 1,5 dl mælk, 250 g mel og 2 tsk bagepulver i.', 'Fordel i 12 muffinforme, og bag ved 200 grader i 18 min.'], ['Yoghurtkage', 'Pisk 3 æg og 200 g sukker, og rør 2 dl yoghurt, 1 dl olie, 250 g mel og 2 tsk bagepulver i.', 'Bag i en form ved 175 grader i 45 min.'], ['Saftig kage med olie', 'Pisk 3 æg og 200 g sukker, og rør 1,5 dl olie, 1,5 dl mælk, 275 g mel og 2 tsk bagepulver i.', 'Bag i en form ved 175 grader i 45 min.']].forEach(function (k) {
    KS.forEach(function (sm) {
      KT.forEach(function (t) {
        ny('Bagning & kager', k[0] + ' med ' + sm[0] + (t[0] ? ' og ' + t[0] : ''), 60, ['æg, sukker, smør, mel og bagepulver (se trin)', sm[1]].concat(t[1]), ['Tænd ovnen, og smør formen.', k[1], 'Vend ' + sm[0] + ' i dejen.', k[2], 'Lad kagen køle af.' + t[2]], 20 + (t[0] ? 8 : 0), ['vegetar']);
      });
    });
  });
  var SK = [['chokoladestykker', '150 g chokoladestykker'], ['havregryn', '100 g havregryn'], ['rosiner', '100 g rosiner'], ['kokos', '75 g kokosmel'], ['hasselnødder', '100 g hasselnødder'], ['mandler', '100 g mandler'], ['tranebær', '100 g tørrede tranebær'], ['hvid chokolade', '100 g hvid chokolade'], ['kanel', '2 tsk kanel'], ['citronskal', '1 citron'], ['peanutbutter', '3 spsk peanutbutter']];
  [['Småkager', '125 g smør, 100 g brun farin, 50 g sukker, 1 æg, 200 g mel, 1 tsk bagepulver', 'Rør smør, farin og sukker, og rør æg, mel og bagepulver i.', 'Sæt klatter på bagepapir, og bag ved 180 grader i 10–12 min.'], ['Havrekager', '100 g smør, 100 g sukker, 1 æg, 150 g havregryn, 75 g mel, 1 tsk bagepulver', 'Smelt smørret, og rør sukker, æg, havregryn, mel og bagepulver i.', 'Sæt små klatter på bagepapir, og bag ved 180 grader i 10 min.'], ['Snitter', '250 g mel, 175 g smør, 75 g flormelis, 1 æg', 'Ælt en mørdej, og stil den koldt 30 min.', 'Rul den ud i aflange stykker, bag ved 200 grader i 10 min., og skær i snitter.'], ['Kagebarer', '100 g smør, 100 g honning, 200 g havregryn, 50 g mel', 'Smelt smør og honning, og rør havregryn og mel i.', 'Tryk det ud i en bradepande, bag ved 175 grader i 20 min., og skær i barer.'], ['Kugler uden bagning', '150 g havregryn, 75 g smør, 50 g sukker, 2 spsk kakao, 2 spsk kaffe eller mælk', 'Rør alt sammen.', 'Rul små kugler, og stil dem koldt.']].forEach(function (b) {
    vpar(SK.map(function (x) { return x[0] })).forEach(function (vv) {
      if (/Havrekager|Kagebarer|Kugler/.test(b[0]) && vv.indexOf('havregryn') >= 0) return;
      var fx = {}; SK.forEach(function (x) { fx[x[0]] = x[1] });
      ny('Bagning & kager', b[0] + ' med ' + vv[0] + ' og ' + vv[1], 30, [b[1], fx[vv[0]], fx[vv[1]]], [b[2], 'Rør ' + vv[0] + ' og ' + vv[1] + ' i.', b[3]], 14, ['vegetar']);
    });
  });
  [['hvedemel', '850 g hvedemel'], ['grahamsmel', '300 g grahamsmel og 500 g hvedemel'], ['speltmel', '400 g speltmel og 400 g hvedemel'], ['rugmel', '200 g rugmel og 600 g hvedemel']].forEach(function (m) {
    [['rosiner', '150 g rosiner'], ['revet ost', '150 g revet ost'], ['revne gulerødder', '2 gulerødder'], ['solsikkekerner', '100 g solsikkekerner'], ['havregryn', '100 g havregryn'], ['oliven', '100 g oliven'], ['soltørrede tomater', '75 g soltørrede tomater'], ['kardemomme', '2 tsk kardemomme'], ['græskarkerner', '100 g græskarkerner'], ['hørfrø', '75 g hørfrø']].forEach(function (t) {
      [['Boller', 'Form 16–20 boller, og lad dem efterhæve 20 min.', 'Bag ved 225 grader i 12–15 min.'], ['Brød i form', 'Kom dejen i en smurt form, og lad den efterhæve 30 min.', 'Bag ved 200 grader i 40 min.'], ['Flutes', 'Form 3 lange flutes, og lad dem efterhæve 20 min.', 'Bag ved 225 grader i 20 min.']].forEach(function (f) {
        ny('Bagning & kager', f[0] + ' af ' + m[0] + ' med ' + t[0], 120, ['50 g gær', '5 dl lunkent vand', '2 tsk salt', '1 spsk olie', m[1], t[1]], ['Rør gæren ud i vandet med salt og olie.', 'Ælt melet og ' + t[0] + ' i, og lad dejen hæve 1 time.', f[1], f[2]], 12, ['vegetar']);
      });
    });
  });
  SKAB = 'billig2';
  var BPr = ['hakketsvin', 'polser', 'aeg', 'bacon', 'linser', 'kikaerter', 'bonner', 'tun'];
  var BVg = ['gulerod', 'kaal', 'porre', 'aerter', 'majs', 'blomkaal'];
  BPr.forEach(function (p) {
    vpar(BVg).forEach(function (vv) {
      var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]), stp = P[p][2] === 'kød' ? 'Brun ' + P[p][0] + ' på en pande.' : p === 'aeg' ? 'Kog æggene i 8 min., og skær dem i både.' : p === 'tun' ? 'Hæld vandet fra tunen.' : 'Skyl ' + P[p][0] + '.';
      [['tomatsovs', ['1 dåse hakkede tomater', '1 tsk oregano']], ['ostesovs', ['30 g smør', '3 spsk mel', '5 dl mælk', '75 g revet ost']], ['karrysovs', ['2 tsk karry', '2 dl madlavningsfløde', '1 dl bouillon']], ['flødesovs', ['2,5 dl madlavningsfløde', '1 bouillonterning']]].forEach(function (sv) {
        ny('Billigt & sundt', 'Billig pasta med ' + P[p][0] + ', ' + vn + ' i ' + sv[0], 25, ['400 g pasta', P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg'].concat(sv[1], ['salt', 'peber']),
          ['Kog pastaen.', stp, 'Steg ' + navnliste(['løg', V[vv[0]][0], V[vv[1]][0]]) + ' i 4 min.', 'Lav ' + sv[0] + ' af ' + navnliste(sv[1]) + ', og kom ' + P[p][0] + ' og grønt i.', 'Vend pastaen i, og smag til.'], P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 8, ['billig'].concat(vegTag(p)));
      });
      [['tomat', ['1 dåse hakkede tomater', '2 dl bouillon']], ['karry', ['2 tsk karry', '4 dl bouillon']], ['soja', ['3 spsk sojasovs', '2 dl bouillon']]].forEach(function (sv) {
        ny('Billigt & sundt', 'Billig risret med ' + P[p][0] + ', ' + vn + ' og ' + sv[0], 35, ['250 g ris', P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg', '1 spsk olie'].concat(sv[1], ['salt']),
          [stp, 'Svits løg og ris i olien i en gryde.', 'Tilsæt ' + vn + '. Hæld ' + navnliste(sv[1]) + ' ved, og kog under låg i 18 min.', 'Vend ' + P[p][0] + ' i, og smag til.'], P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 6, ['billig'].concat(vegTag(p)));
      });
      [['kartoffelfad', '1 kg kartofler i skiver', 'Læg kartoffelskiverne i et fad.'], ['tortillafad', '8 tortillas', 'Fyld tortillaerne, rul dem, og læg dem i et fad.']].forEach(function (fd) {
        ny('Billigt & sundt', 'Billigt ' + fd[0] + ' med ' + P[p][0] + ', ' + vn, 50, [fd[1], P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg', '1 dåse hakkede tomater', '100 g revet ost', 'salt', 'peber'],
          [stp, 'Steg ' + navnliste(['løg', V[vv[0]][0], V[vv[1]][0]]) + ', og rør tomaten i.', fd[2] + (fd[0] === 'kartoffelfad' ? ' Kom ' + P[p][0] + ' og grøntsagerne ovenpå.' : ''), 'Drys ost over, og bag ved 200 grader i ' + (fd[0] === 'kartoffelfad' ? '40' : '20') + ' min.'], P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 12, ['billig'].concat(vegTag(p)));
      });
    });
  });
  SKAB = 'slank2';
  var LP = ['kylling', 'kalkun', 'torsk', 'sej', 'laks', 'rejer', 'tofu', 'kikaerter'];
  LP.forEach(function (p) {
    vpar(['broccoli', 'squash', 'peberfrugt', 'blomkaal', 'spinat', 'tomat']).forEach(function (vv) {
      var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]);
      [['citron og dild', ['1 citron', 'dild']], ['chili og hvidløg', ['1 chili', '2 fed hvidløg']], ['paprika og timian', ['2 tsk paprika', '1 tsk timian']], ['ingefær og lime', ['1 stk ingefær', '1 lime']]].forEach(function (k) {
        ny('Slankemad', 'Let ovnret med ' + P[p][0] + ', ' + vn + ' – ' + k[0], 35, [P[p][1], V[vv[0]][1], V[vv[1]][1], '1 rødløg', '1 tsk olie'].concat(k[1], ['salt', 'peber']),
          ['Tænd ovnen på 200 grader.', 'Skær ' + navnliste([V[vv[0]][0], V[vv[1]][0], 'løg']) + ' i stykker, og læg det i et fad med ' + k[0] + '.', 'Læg ' + P[p][0] + ' ovenpå, og dryp med olien.', 'Bag i ' + (P[p][2] === 'fisk' ? '18' : '25') + ' min. Servér uden kartofler eller med en stor salat.'], P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 4, ['let'].concat(vegTag(p)));
      });
      [['soja og ingefær', ['2 spsk sojasovs', '1 stk ingefær']], ['chili og lime', ['1 chili', '1 lime', '1 spsk fiskesovs']], ['hvidløg og citron', ['3 fed hvidløg', '1 citron']]].forEach(function (k) {
        ny('Slankemad', 'Let wok uden ris med ' + P[p][0] + ', ' + vn + ' – ' + k[0], 20, [P[p][1], V[vv[0]][1], V[vv[1]][1], '100 g bønnespirer', '1 tsk olie'].concat(k[1]),
          ['Skær ' + P[p][0] + ' og grøntsagerne i strimler.', 'Steg ' + P[p][0] + ' i olien ved høj varme.', 'Tilsæt ' + navnliste([V[vv[0]][0], V[vv[1]][0], 'bønnespirer']) + ', og steg 3 min.', 'Smag til med ' + k[0] + '.'], P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 4, ['let'].concat(vegTag(p)));
      });
    });
  });

  // 26) Danske retter (ejeren 4.12.2026: »Nu finder du 2500 danske retter«)
  SKAB = 'dansk';
  var DSV = {
    brun: ['brun sovs', ['30 g smør', '3 spsk mel', '4 dl bouillon', 'kulør'], 'Brun smør og mel på panden, pisk bouillonen i, og kog sovsen jævn. Smag til med kulør, salt og peber.'],
    floede: ['flødesovs', ['2 dl fløde', '2 dl bouillon', '1 spsk mel'], 'Hæld fløde og bouillon på panden, og jævn med mel udrørt i koldt vand.'],
    loeg: ['bløde løg og sovs', ['3 løg', '30 g smør', '3 dl bouillon', '1 spsk mel'], 'Steg løgene bløde og gyldne i smør, og lav sovs af bouillon og mel på panden.'],
    champ: ['champignon-flødesovs', ['250 g champignon', '2 dl fløde', '1 dl bouillon'], 'Steg svampene, hæld fløde og bouillon ved, og kog sovsen lidt ind.'],
    sennep: ['sennepssovs', ['30 g smør', '3 spsk mel', '4 dl mælk', '2 spsk grov sennep'], 'Lav en hvid sovs af smør, mel og mælk, og rør sennep i.'],
    persille: ['persillesovs', ['30 g smør', '3 spsk mel', '5 dl mælk', '1 bundt persille'], 'Lav en hvid sovs af smør, mel og mælk, og rør hakket persille i.'],
    smoer: ['smeltet smør og citron', ['75 g smør', '1 citron'], 'Smelt smørret, og pres citron i.'],
    remo: ['remoulade og citron', ['1,5 dl remoulade', '1 citron'], 'Stil remoulade og citronbåde frem.'],
    dild: ['dildsovs', ['2 dl creme fraiche', '1 bundt dild', '1 citron'], 'Rør creme fraiche med hakket dild og citron.'],
    peberrod: ['smør og revet peberrod', ['75 g smør', '3 spsk revet peberrod'], 'Smelt smørret, og stil peberrod frem.']
  };
  var DKP = [
    ['frikadeller', '500 g hakket svinekød, 1 æg, 1 løg, 3 spsk mel og 1,5 dl mælk', 'Rør farsen, form frikadellerne, og steg dem 5 min. på hver side.', ['brun', 'floede', 'loeg'], 'kød', 26],
    ['hakkebøffer', '500 g hakket oksekød', 'Form 4 bøffer, og steg dem 4 min. på hver side.', ['loeg', 'brun', 'champ'], 'kød', 30],
    ['krebinetter', '500 g hakket svinekød, 1 æg og 1 dl rasp', 'Form flade bøffer, vend dem i æg og rasp, og steg dem gyldne.', ['brun', 'floede'], 'kød', 26],
    ['karbonader', '500 g hakket kalv og flæsk, 1 æg og 1 dl rasp', 'Form karbonader, vend dem i æg og rasp, og steg dem gyldne i smør.', ['brun', 'floede'], 'kød', 30],
    ['medisterpølse', '600 g medisterpølse', 'Steg pølsen ved jævn varme i 20 min., og vend den undervejs.', ['brun', 'sennep'], 'kød', 24],
    ['stegt flæsk', '800 g stegeflæsk i skiver', 'Steg flæsket sprødt på panden eller i ovnen ved 225 grader i 25 min.', ['persille', 'loeg'], 'kød', 28],
    ['svinekoteletter', '4 svinekoteletter', 'Steg koteletterne 4 min. på hver side.', ['brun', 'floede', 'loeg'], 'kød', 30],
    ['mørbradbøffer', '1 svinemørbrad', 'Skær mørbraden i bøffer, tryk dem flade, og steg dem 3 min. på hver side.', ['champ', 'loeg', 'floede'], 'kød', 40],
    ['kyllingebryst', '4 kyllingebryst', 'Steg kyllingen gylden og gennemstegt, ca. 6 min. på hver side.', ['floede', 'champ'], 'kød', 32],
    ['kalvelever', '500 g kalvelever i skiver', 'Vend leveren i mel, og steg den 2 min. på hver side.', ['loeg'], 'kød', 24],
    ['kogt hamburgerryg', '1 kg hamburgerryg', 'Kog hamburgerryggen i vand i 45 min., og skær den i skiver.', ['sennep', 'floede'], 'kød', 36],
    ['fiskefrikadeller', '500 g hakket fisk, 1 æg, 1 løg, 2 spsk mel og dild', 'Rør farsen, form frikadellerne, og steg dem i smør.', ['remo', 'persille', 'dild'], 'fisk', 28],
    ['stegt rødspætte', '4 rødspættefileter og 2 spsk rugmel', 'Vend fisken i rugmel, og steg den 3 min. på hver side i smør.', ['persille', 'smoer', 'remo'], 'fisk', 46],
    ['kogt torsk', '800 g torskefilet', 'Pocher torsken i letsaltet vand i 6–8 min.', ['sennep', 'peberrod', 'smoer'], 'fisk', 48],
    ['ovnbagt laks', '600 g laks', 'Bag laksen ved 200 grader i 15–18 min.', ['dild', 'smoer'], 'fisk', 46],
    ['kogt kylling', '1 hel kylling', 'Kog kyllingen med en gulerod og et løg i 1 time, og skær den ud.', ['persille', 'floede'], 'kød', 30],
    ['flæskesteg', '1,5 kg flæskesteg med svær', 'Rids sværen, gnid med salt, og steg ved 180 grader i 1½ time. Skru op til sværen popper.', ['brun', 'floede'], 'kød', 34],
    ['stegte sild', '8 sildefileter og 2 spsk rugmel', 'Vend sildene i rugmel, og steg dem gyldne i smør.', ['remo', 'smoer'], 'fisk', 22]
  ];
  var DKK = [['kogte kartofler', '1 kg kartofler', 'Kog kartoflerne møre.'], ['nye kartofler med persille', '1 kg nye kartofler og persille', 'Kog kartoflerne, og vend dem i smør og persille.'], ['kartoffelmos', '1 kg kartofler, 2 dl mælk og 30 g smør', 'Kog kartoflerne, og mos dem med mælk og smør.'], ['brunede kartofler', '1 kg små kartofler, 75 g sukker og 30 g smør', 'Kog kartoflerne, og brun dem i karamel af sukker og smør.'], ['kartoffelbåde', '1 kg kartofler', 'Skær kartoflerne i både, og bag dem i olie ved 220 grader i 35 min.'], ['kartoffelsalat', '1 kg nye kartofler, 1 dl creme fraiche, 1 rødløg og purløg', 'Kog kartoflerne, og vend dem i creme fraiche, løg og purløg.'], ['stuvede kartofler', '1 kg kartofler, 30 g smør, 2 spsk mel og 4 dl mælk', 'Kog kartoflerne, skær dem i tern, og vend dem i en hvid sovs med persille.'], ['hasselbagte kartofler', '1 kg kartofler og 30 g smør', 'Skær tætte snit i kartoflerne, pensl med smør, og bag dem ved 200 grader i 50 min.']];
  var DKG = { kød: [['rødkål', '1 glas rødkål'], ['ærter og gulerødder', '250 g ærter og 3 gulerødder'], ['agurkesalat', '1 agurk, eddike og sukker'], ['grønne bønner', '300 g grønne bønner'], ['syltede rødbeder', '1 glas rødbeder'], ['asier', '1 glas asier'], ['stuvede ærter', '300 g ærter, smør, mel og mælk'], ['stuvet hvidkål', '½ hvidkål, smør, mel og mælk'], ['waldorfsalat', '2 æbler, selleri, valnødder og creme fraiche'], ['grøn salat', '1 hjertesalat og tomater']],
    fisk: [['agurkesalat', '1 agurk, eddike og sukker'], ['ærter og gulerødder', '250 g ærter og 3 gulerødder'], ['grønne bønner', '300 g grønne bønner'], ['syltede rødbeder', '1 glas rødbeder'], ['grønne asparges', '1 bundt asparges'], ['dampet broccoli', '1 broccoli'], ['revet gulerodssalat', '4 gulerødder og 1 citron'], ['grøn salat', '1 hjertesalat og tomater']] };
  function dkGroent(g) { return /salat/.test(g) ? 'Lav ' + g + '.' : /^stuve/.test(g) ? 'Lav ' + g + ' i en hvid sovs.' : /rødkål|rødbeder|asier/.test(g) ? 'Varm eller stil ' + g + ' frem.' : 'Kog eller damp ' + g + ' i 4 min.' }
  DKP.forEach(function (p) {
    p[3].forEach(function (sk) {
      var sv = DSV[sk];
      DKK.forEach(function (k) {
        DKG[p[4]].forEach(function (g) {
          ny('Danske klassikere', stor(p[0]) + ' med ' + sv[0] + ', ' + k[0] + ' og ' + g[0], 45, [p[1], k[1], g[1]].concat(sv[1], ['salt', 'peber']),
            [k[2], p[2], sv[2], dkGroent(g[0]), 'Servér ' + p[0] + ' med ' + sv[0] + ', ' + k[0] + ' og ' + g[0] + '.'], p[5] + 10, ['dansk']);
        });
      });
    });
  });
  [['Hønsekødsuppe', '1 høne eller 1 kg kyllingestykker, 2 gulerødder, 1 porre og 1 selleri', 'Kog kødet med grøntsagerne i 2 l vand i 1½–2 timer, og si suppen.'], ['Oksekødsuppe', '800 g oksebryst, 2 gulerødder, 1 porre og 1 selleri', 'Kog kødet med grøntsagerne i 2 l vand i 2 timer, og si suppen.'], ['Kartoffel-porresuppe', '1 kg kartofler, 2 porrer og 1,2 l bouillon', 'Kog kartofler og porrer i bouillonen i 20 min., og blend suppen.'], ['Aspargessuppe', '2 glas asparges, 30 g smør, 3 spsk mel, 1 l bouillon og 1 dl fløde', 'Lav en jævnet suppe af smør, mel, bouillon og aspargesvand, og kom asparges og fløde i.'], ['Blomkålssuppe', '1 blomkål, 1 løg og 1 l bouillon', 'Kog blomkål og løg i bouillonen i 15 min., og blend suppen.'], ['Grønkålssuppe', '300 g grønkål, 3 kartofler og 1,2 l bouillon', 'Kog kartoflerne i bouillonen i 15 min., kom hakket grønkål i, og kog 5 min.'], ['Tomatsuppe', '2 dåser hakkede tomater, 1 løg og 8 dl bouillon', 'Kog tomat, løg og bouillon i 15 min., og blend suppen.'], ['Hvidkålssuppe', '½ hvidkål, 2 gulerødder og 1,5 l bouillon', 'Kog kål og gulerødder i bouillonen i 20 min.'], ['Gulerodssuppe', '1 kg gulerødder, 1 løg og 1 l bouillon', 'Kog gulerødder og løg i bouillonen i 20 min., og blend suppen.'], ['Sellerisuppe', '1 knoldselleri, 2 kartofler og 1 l bouillon', 'Kog selleri og kartofler i bouillonen i 20 min., og blend suppen.']].forEach(function (su) {
    [['melboller', '50 g smør, 75 g mel, 1,5 dl vand og 2 æg', 'Kog smør og vand, rør melet i, pisk æggene i, og kog små boller i suppen i 5 min.'], ['kødboller', '250 g hakket svinekød, 1 æg og 2 spsk mel', 'Rør farsen, og kog små kødboller i suppen i 6 min.'], ['sprødt bacon', '150 g bacon', 'Steg baconen sprød, og drys den over suppen.'], ['ristede rugbrødscroutoner', '3 skiver rugbrød og 20 g smør', 'Skær rugbrødet i tern, og rist dem sprøde i smør.'], ['æg og purløg', '4 kogte æg og purløg', 'Halvér æggene, og læg dem i suppen med purløg.']].forEach(function (t) {
      ny('Danske klassikere', su[0] + ' med ' + t[0], 60, [su[1], t[1], 'salt', 'peber'], [su[2], t[2], 'Smag suppen til med salt og peber.'], 24, ['dansk']);
    });
  });
  [['Gammeldags oksegryde', '800 g oksebov i tern'], ['Svinegryde', '800 g svinekød i tern'], ['Kyllingegryde', '800 g kyllingelår'], ['Kalvegryde', '800 g kalvekød i tern'], ['Pølsegryde', '8 pølser']].forEach(function (gr) {
    [['rodfrugter', '3 gulerødder, 2 persillerødder og 1 pastinak'], ['champignon og fløde', '250 g champignon og 2 dl fløde'], ['porrer og fløde', '2 porrer og 2 dl fløde'], ['tomat og paprika', '1 dåse hakkede tomater og 2 tsk paprika'], ['perleløg og bacon', '12 perleløg og 150 g bacon']].forEach(function (t) {
      [['kogte kartofler', '1 kg kartofler'], ['kartoffelmos', '1 kg kartofler og 2 dl mælk'], ['ris', '300 g ris'], ['rugbrød', '1 rugbrød']].forEach(function (b) {
        ny('Danske klassikere', gr[0] + ' med ' + t[0] + ' og ' + b[0], 90, [gr[1], '1 løg', t[1], '5 dl bouillon', '2 spsk mel', '2 laurbærblade', b[1], 'salt', 'peber'],
          ['Brun kødet i en gryde, og drys melet over.', 'Tilsæt løg, ' + t[0] + ', laurbær og bouillon.', 'Simr under låg i 1 time' + (gr[0] === 'Pølsegryde' ? ' (pølserne kun de sidste 15 min.)' : '') + '.', 'Tilbered ' + b[0] + ', og servér gryden med det.'], 34, ['dansk']);
      });
    });
  });
  [['æg og rejer', '4 kogte æg og 200 g rejer', 'mayonnaise og dild'], ['leverpostej', '200 g leverpostej', 'sprødt bacon og champignon'], ['rullepølse', '200 g rullepølse', 'sky og løg'], ['roastbeef', '200 g roastbeef', 'remoulade, ristede løg og peberrod'], ['frikadeller', '4 kolde frikadeller', 'rødkål og agurkesalat'], ['kartofler', '8 kogte kartofler', 'mayonnaise, purløg og ristede løg'], ['æg og tomat', '4 kogte æg og 3 tomater', 'mayonnaise og karse'], ['marinerede sild', '1 glas marinerede sild', 'rødløg og kapers'], ['røget laks', '200 g røget laks', 'røræg og dild'], ['hønsesalat', '300 g kylling, mayonnaise og asparges', 'sprødt bacon'], ['tun-mousse', '1 dåse tun og 1 dl creme fraiche', 'citron og karse'], ['ost', '200 g skiver ost', 'radiser og peber'], ['skinke', '200 g skinke', 'italiensk salat'], ['fiskefilet', '4 stegte fiskefileter', 'remoulade og citron'], ['pariserbøf', '4 små bøffer', 'æggeblomme, kapers og peberrod'], ['dyrlægens natmad', 'leverpostej, saltkød og sky', 'løg og karse']].forEach(function (pl) {
    [['rugbrød', '8 skiver rugbrød'], ['groft franskbrød', '8 skiver groft franskbrød'], ['knækbrød', '8 knækbrød']].forEach(function (br) {
      ny('Danske klassikere', 'Smørrebrød med ' + pl[0] + ' og ' + pl[2] + ' på ' + br[0], 15, [br[1], 'smør', pl[1], pl[2]], ['Smør brødet tyndt.', 'Læg ' + pl[0] + ' på.', 'Pynt med ' + pl[2] + '.'], 24, ['dansk']);
    });
  });
  [['Rødgrød', '500 g blandede røde bær, 150 g sukker og 3 spsk kartoffelmel'], ['Æblegrød', '1 kg æbler, 100 g sukker og 1 vaniljestang'], ['Rabarbergrød', '600 g rabarber, 150 g sukker og 2 spsk kartoffelmel'], ['Stikkelsbærgrød', '500 g stikkelsbær, 150 g sukker og 2 spsk kartoffelmel'], ['Blommegrød', '600 g blommer, 100 g sukker og 2 spsk kartoffelmel'], ['Kirsebærgrød', '500 g kirsebær, 100 g sukker og 2 spsk kartoffelmel']].forEach(function (gd) {
    [['fløde', '2 dl fløde'], ['mælk', '3 dl mælk'], ['flødeskum', '2,5 dl piskefløde'], ['vaniljeis', '½ l vaniljeis']].forEach(function (t) {
      ny('Kage & dessert', gd[0] + ' med ' + t[0], 25, [gd[1], '2 dl vand', t[1]], ['Kog frugten med sukker og vand i 10 min.', 'Jævn med kartoffelmel udrørt i koldt vand (ikke ved æblegrød).', 'Lad grøden køle af.', 'Servér med ' + t[0] + '.'], 16, ['dansk', 'vegetar']);
    });
  });

  // 27) Forretter, salater og desserter (ejeren 4.12.2026: »Nu finder du 1000 forretter og salater og desserter«)
  SKAB = 'forret2';
  [['rejer og dild', '200 g rejer, 1 dl creme fraiche og dild'], ['røget laks og peberrod', '150 g røget laks, 1 dl creme fraiche og 1 spsk revet peberrod'], ['høns i asparges', '250 g kogt kylling, 1 glas asparges, 1 dl fløde og 1 spsk mel'], ['svampe og timian', '300 g svampe, 1 dl fløde og timian'], ['spinat og feta', '150 g spinat og 100 g feta'], ['skinke og ost', '150 g skinke og 100 g revet ost'], ['gedeost og rødløg', '125 g gedeost, 1 rødløg og 1 spsk honning'], ['porre og bacon', '1 porre og 100 g bacon'], ['laks og spinat', '200 g laks og 100 g spinat'], ['ærter og mynte', '250 g ærter, 50 g feta og mynte']].forEach(function (f) {
    [['Tarteletter', '12 små tarteletter', 'Varm tarteletterne i ovnen ved 180 grader i 5 min.', 'Fyld tarteletterne lige før servering.'], ['Butterdejskurve', '1 rulle butterdej', 'Skær butterdejen i firkanter, læg dem i en muffinform, og bag ved 200 grader i 12 min.', 'Fyld kurvene, og servér lune.'], ['Mini-tærter', '1 rulle mørdej, 2 æg og 1 dl mælk', 'Læg dejen i små forme.', 'Fordel fyldet, hæld æg pisket med mælk over, og bag ved 190 grader i 20 min.']].forEach(function (b) {
      ny('Forretter', b[0] + ' med ' + f[0], 30, [b[1], f[1], 'salt', 'peber'], [b[2], 'Lav fyldet: ' + (/svampe|porre|spinat|høns|laks og spinat/.test(f[0]) ? 'steg og bland ' : 'bland ') + f[1].replace(/^\d+ g /, '') + '. Smag til med salt og peber.', b[3]], 22, /rejer|laks|høns|skinke|bacon/.test(f[0]) ? [] : ['vegetar']);
    });
  });
  var RB = [['æg', '2 kogte æg'], ['rejer', '100 g rejer'], ['røget laks', '100 g røget laks'], ['avocado', '1 avocado'], ['rødbede', '1 kogt rødbede'], ['hønsesalat', '150 g hønsesalat'], ['røget makrel', '1 røget makrel'], ['radiser', '1 bundt radiser'], ['karse', '1 bakke karse'], ['peberrodscreme', '1 dl creme fraiche og 1 spsk peberrod']];
  vpar(RB.map(function (x) { return x[0] })).forEach(function (vv) {
    var fx = {}; RB.forEach(function (x) { fx[x[0]] = x[1] });
    ny('Forretter', 'Rugbrødsbidder med ' + vv[0] + ' og ' + vv[1], 15, ['4 skiver rugbrød', 'smør', fx[vv[0]], fx[vv[1]]], ['Skær rugbrødet i små firkanter, og smør dem.', 'Læg ' + vv[0] + ' på.', 'Pynt med ' + vv[1] + ', og servér som lille forret eller snack.'], 16, ['dansk']);
  });
  [['rejer og citron', '100 g rejer og 1 citron'], ['tun og kapers', '1 dåse tun og 1 spsk kapers'], ['karry og æble', '1 tsk karry og ½ æble'], ['røget laks og dild', '75 g røget laks og dild'], ['avocado og lime', '1 avocado og 1 lime'], ['bacon og purløg', '75 g sprødt bacon og purløg'], ['peberrod og rødbede', '1 spsk peberrod og 1 rødbede'], ['krydderurter', 'persille, dild og purløg']].forEach(function (f) {
    ny('Forretter', 'Fyldte æg med ' + f[0], 20, ['6 æg', '3 spsk mayonnaise', f[1]], ['Kog æggene i 9 min., køl dem, og halvér dem.', 'Tag blommerne ud, og mos dem med mayonnaise og ' + f[0] + '.', 'Fyld blandingen tilbage i de hvide halvdele, og pynt.'], 12, /rejer|tun|laks|bacon/.test(f[0]) ? [] : ['vegetar']);
  });
  [['røget laks', '150 g røget laks'], ['rejer', '200 g rejer'], ['røget ørred', '150 g røget ørred'], ['lakserogn', '1 glas lakserogn'], ['gravad laks', '150 g gravad laks'], ['røræg og purløg', '4 æg og purløg'], ['champignon', '200 g svampe'], ['rødbeder og gedeost', '2 rødbeder og 100 g gedeost'], ['avocado og tomat', '1 avocado og 2 tomater'], ['krabbesalat', '200 g krabbesalat']].forEach(function (t) {
    [['blinis', '16 små blinis'], ['små kartoffelpandekager', '4 kartofler, 1 æg og 2 spsk mel']].forEach(function (b) {
      ny('Forretter', stor(b[0]) + ' med ' + t[0] + ' og creme fraiche', 25, [b[1], t[1], '1 dl creme fraiche', 'dild'], [b[0] === 'blinis' ? 'Varm blinis på en tør pande.' : 'Riv kartoflerne, rør æg og mel i, og steg små, sprøde pandekager.', 'Kom en klat creme fraiche på hver.', 'Læg ' + t[0] + ' ovenpå, og pynt med dild.'], 26, /laks|rejer|ørred|rogn|krabbe/.test(t[0]) ? [] : ['vegetar']);
    });
  });
  [['kammuslinger', '8 kammuslinger', 36], ['røget andebryst', '150 g røget andebryst', 30], ['burrata', '2 burrata', 28], ['parmaskinke', '100 g parmaskinke', 24], ['røget makrel', '2 røgede makreller', 16], ['krabbekød', '200 g krabbekød', 32]].forEach(function (h) {
    [['melon', '¼ melon'], ['pære', '2 pærer'], ['appelsin', '2 appelsiner'], ['granatæble', '1 granatæble'], ['figner', '4 figner'], ['asparges', '1 bundt grønne asparges']].forEach(function (f) {
      [['citrondressing', ['1 citron', '3 spsk olivenolie']], ['balsamico', ['2 spsk balsamico', '2 spsk olivenolie']], ['honning-sennepsdressing', ['1 spsk honning', '1 spsk sennep', '3 spsk olie']]].forEach(function (d) {
        ny('Forretter', 'Forretssalat med ' + h[0] + ', ' + f[0] + ' og ' + d[0], 15, [h[1], f[1], '100 g rucola'].concat(d[1]), [h[0] === 'kammuslinger' ? 'Steg kammuslingerne 1 min. på hver side.' : 'Del ' + h[0] + ' i passende stykker.', 'Skær ' + f[0] + ' i skiver eller både.', 'Anret på 4 tallerkener med rucola, og dryp med ' + d[0] + '.'], h[2] + 10, h[0] === 'burrata' ? ['vegetar', 'let'] : ['let']);
      });
    });
  });
  SKAB = 'salat2';
  var SA = [['tomater', '250 g cherrytomater'], ['agurk', '1 agurk'], ['avocado', '1 avocado'], ['feta', '100 g feta'], ['æble', '1 æble'], ['granatæble', '1 granatæble'], ['ristede græskarkerner', '50 g græskarkerner'], ['valnødder', '50 g valnødder'], ['rødløg', '1 rødløg'], ['majs', '1 dåse majs']];
  [['spinat', '150 g babyspinat'], ['rucola', '100 g rucola'], ['hjertesalat', '2 hjertesalater'], ['grønkål', '200 g grønkål'], ['spidskål', '¼ spidskål']].forEach(function (b) {
    vpar(SA.map(function (x) { return x[0] })).forEach(function (vv) {
      var fx = {}; SA.forEach(function (x) { fx[x[0]] = x[1] });
      [['citron og olivenolie', ['1 citron', '3 spsk olivenolie']], ['balsamico', ['2 spsk balsamico', '2 spsk olivenolie']], ['honning og sennep', ['1 spsk honning', '1 spsk sennep', '3 spsk olie', '1 spsk eddike']], ['yoghurtdressing', ['1 dl yoghurt', '1 fed hvidløg']]].forEach(function (d) {
        ny('Salater', stor(b[0]) + 'salat med ' + vv[0] + ' og ' + vv[1] + ' – ' + d[0], 15, [b[1], fx[vv[0]], fx[vv[1]]].concat(d[1], ['salt', 'peber']),
          [b[0] === 'grønkål' ? 'Riv grønkålen i små stykker, og massér den med lidt salt og olie, så den bliver mør.' : b[0] === 'spidskål' ? 'Snit spidskålen fint.' : 'Skyl ' + b[0] + ', og lad det dryppe af.', 'Skær ' + vv[0] + ' og ' + vv[1] + ' i mindre stykker.', 'Rør dressingen af ' + navnliste(d[1]) + ', og smag til.', 'Vend det hele sammen lige før servering.'], 14, ['vegetar', 'let']);
      });
    });
  });
  SKAB = 'dessert2';
  [['vaniljeis', '½ l vaniljeis'], ['chokoladeis', '½ l chokoladeis'], ['jordbæris', '½ l jordbæris'], ['citronsorbet', '½ l citronsorbet']].forEach(function (is) {
    [['varme bær', '300 g frosne bær og 2 spsk sukker', 'Varm bærrene med sukker i 3 min.'], ['karamelsovs', '1 dl fløde og 75 g sukker', 'Smelt sukkeret til karamel, og pisk fløden i.'], ['chokoladesovs', '100 g chokolade og 1 dl fløde', 'Smelt chokolade og fløde sammen.'], ['ristede mandler', '75 g mandler og 1 spsk sukker', 'Rist mandlerne med sukker på en pande.'], ['friske jordbær', '250 g jordbær', 'Skær jordbærrene i kvarte.'], ['mango og passionsfrugt', '1 mango og 2 passionsfrugter', 'Skær mangoen i tern, og tag kernerne ud af passionsfrugterne.'], ['knuste makroner', '100 g makroner', 'Knus makronerne groft.'], ['bagte æbler', '3 æbler og 1 tsk kanel', 'Steg æbletern med kanel og lidt sukker.'], ['marengs og bær', '4 små marengs og 200 g bær', 'Knus marengsen groft.'], ['brownie-stykker', '4 brownies', 'Skær brownies i tern.']].forEach(function (t) {
      ny('Kage & dessert', stor(is[0]) + ' med ' + t[0], 15, [is[1], t[1]], [t[2], 'Tag isen ud 5 min. før, så den er nem at øse.', 'Fordel isen i skåle, og kom ' + t[0] + ' over.'], 20, ['vegetar']);
    });
  });
  var DFr = [['æbler', '1 kg æbler'], ['pærer', '6 pærer'], ['blommer', '600 g blommer'], ['rabarber', '600 g rabarber'], ['blåbær', '400 g blåbær'], ['hindbær', '400 g hindbær'], ['kirsebær', '500 g kirsebær'], ['ferskner', '6 ferskner'], ['jordbær', '500 g jordbær'], ['stikkelsbær', '500 g stikkelsbær']];
  DFr.forEach(function (f) {
    [['mørdejstærte', '1 mørdejsbund', 'Læg frugten i mørdejsbunden med 3 spsk sukker.', 'Bag ved 200 grader i 30 min.'], ['crumble', '100 g mel, 75 g smør og 75 g sukker', 'Læg frugten i et fad med 3 spsk sukker, og smuldr mel, smør og sukker over.', 'Bag ved 200 grader i 30 min.'], ['butterdejstærte', '1 rulle butterdej', 'Læg butterdejen på en plade, og fordel frugten i midten med 3 spsk sukker.', 'Fold kanterne op, og bag ved 210 grader i 25 min.']].forEach(function (b) {
      [['flødeskum', '2,5 dl piskefløde'], ['vaniljeis', '½ l vaniljeis'], ['vaniljecreme', '2,5 dl vaniljecreme']].forEach(function (sv) {
        ny('Kage & dessert', stor(b[0]) + ' med ' + f[0] + ' – med ' + sv[0], 50, [f[1], '3 spsk sukker', b[1], sv[1]], ['Tænd ovnen.', 'Skær frugten i stykker, hvis den er stor.', b[2], b[3], 'Servér lun med ' + sv[0] + '.'], 22, ['vegetar']);
      });
    });
  });
  [['æbler', '4 æbler'], ['pærer', '4 pærer'], ['ferskner', '4 ferskner'], ['bananer', '4 bananer'], ['blommer', '8 blommer'], ['ananas', '1 ananas']].forEach(function (f) {
    [['kanel og honning', '2 spsk honning og 1 tsk kanel'], ['marcipan', '75 g marcipan'], ['havregryn og smør', '50 g havregryn, 30 g smør og 2 spsk sukker'], ['nødder og rosiner', '50 g nødder og 30 g rosiner']].forEach(function (t) {
      [['vaniljeis', '½ l vaniljeis'], ['græsk yoghurt', '3 dl græsk yoghurt'], ['flødeskum', '2,5 dl piskefløde']].forEach(function (sv) {
        ny('Kage & dessert', 'Bagte ' + f[0] + ' med ' + t[0] + ' – med ' + sv[0], 35, [f[1], t[1], sv[1]], ['Tænd ovnen på 200 grader.', 'Halvér frugten (skær ananas i skiver), og læg den i et fad.', 'Fordel ' + t[0] + ' over.', 'Bag i 20–25 min., og servér lun med ' + sv[0] + '.'], 18, ['vegetar']);
      });
    });
  });
  [['jordbær', '250 g jordbær'], ['hindbær', '200 g hindbær'], ['blåbær', '200 g blåbær'], ['citron', '2 citroner'], ['passionsfrugt', '4 passionsfrugter'], ['mango', '1 mango'], ['chokolade', '100 g chokolade'], ['karamel', '1 dl karamelsovs'], ['kirsebær', '1 glas kirsebær'], ['lakrids', '1 spsk lakridspulver']].forEach(function (sm) {
    [['Cheesecake i glas', '100 g digestive-kiks, 40 g smør, 200 g flødeost, 2 dl piskefløde og 3 spsk sukker', 'Knus kiksene med smeltet smør, og læg dem i bunden af glas.', 'Pisk flødeost, fløde og sukker, og læg cremen ovenpå.'], ['Mousse', '3 æg, 2,5 dl piskefløde, 3 blade husblas og 75 g sukker', 'Pisk blommer og sukker, smelt husblasen i lidt saft, og rør den i.', 'Vend piskede hvider og flødeskum i, hæld i glas, og stil koldt i 3 timer.'], ['Yoghurtdessert', '5 dl græsk yoghurt, 2 spsk honning og 100 g knust müsli', 'Rør yoghurten med honning.', 'Læg yoghurt, müsli og smag i lag i glas.']].forEach(function (b) {
      ny('Kage & dessert', b[0] + ' med ' + sm[0], b[0] === 'Mousse' ? 30 : 15, [b[1], sm[1]], [b[2], b[3], 'Pynt med ' + sm[0] + ', og stil koldt til servering.'], 22, ['vegetar']);
    });
  });

  // 28) Fyld op til ca. 1000 retter i de små grupper (ejeren 4.12.2026: »find de steder der ikke har så mange retter og giv dem alle sammen 1000 retter hver«)
  SKAB = 'fyld';
  var GRT = {};
  function nyG(g, maks, kat, navn, tid, ing, trin, pris, tags) { if ((GRT[g] || 0) >= maks) return; var n = ud.length; ny(kat, navn, tid, ing, trin, pris, tags); if (ud.length > n) GRT[g] = (GRT[g] || 0) + 1 }
  var NYLA = [
    ['Tyskland', 'Tysk', ['1 spsk grov sennep', '1 tsk kommen', '1 dl fløde'], 'sennep og kommen', 'kartofler', '1 kg kartofler', 986],
    ['Sverige', 'Svensk', ['2 dl fløde', '1 tsk allehånde', '2 spsk tyttebær'], 'fløde, allehånde og tyttebær', 'kartoffelmos', '1 kg kartofler og 2 dl mælk', 494],
    ['Norge', 'Norsk', ['1 bundt dild', '2 dl creme fraiche', '1 citron'], 'dild, creme fraiche og citron', 'kogte kartofler', '1 kg kartofler', 494],
    ['Polen', 'Polsk', ['1 tsk merian', '2 dl creme fraiche', '2 fed hvidløg'], 'merian og creme fraiche', 'kartofler', '1 kg kartofler', 994],
    ['England', 'Engelsk', ['2 spsk worcestershiresovs', '1 tsk timian', '3 dl bouillon'], 'worcestershiresovs og timian', 'kartoffelmos', '1 kg kartofler og 2 dl mælk', 990],
    ['Ungarn', 'Ungarsk', ['2 spsk paprika', '1 dåse hakkede tomater', '1 dl creme fraiche'], 'paprika og tomat', 'nudler', '300 g ægnudler', 992],
    ['Brasilien', 'Brasiliansk', ['1 dåse kokosmælk', '1 lime', 'koriander'], 'kokosmælk, lime og koriander', 'ris', '300 g ris', 987],
    ['Tyrkiet', 'Tyrkisk', ['2 tsk paprika', '1 tsk spidskommen', '2 dl yoghurt'], 'paprika, spidskommen og yoghurt', 'bulgur', '250 g bulgur', 992],
    ['Portugal', 'Portugisisk', ['1 tsk chili (piri piri)', '3 fed hvidløg', '1 citron'], 'chili, hvidløg og citron', 'kartofler', '1 kg kartofler', 996],
    ['Indonesien', 'Indonesisk', ['3 spsk ketjap manis eller sojasovs', '1 stk ingefær', '2 spsk peanutbutter'], 'ketjap manis, ingefær og peanut', 'ris', '300 g ris', 990],
    ['Afrika', 'Vestafrikansk', ['2 spsk tomatpuré', '1 tsk timian', '1 chili'], 'tomat, timian og chili', 'ris', '300 g ris', 994],
    ['Østeuropa', 'Russisk', ['2 dl creme fraiche', '1 bundt dild', '1 spsk sennep'], 'creme fraiche, dild og sennep', 'boghvede eller kartofler', '250 g boghvede', 984]];
  var MAKS = { 'Kinesisk': 712, 'Indien': 731, 'Thailand': 557, 'Japan': 313, 'Korea': 744, 'Vietnam': 749, 'Mellemøsten': 683, 'Marokko': 209, 'Frankrig': 730, 'Spanien': 748, 'USA': 594, 'Mexicansk & street food': 460, 'Italien': 0, 'Grækenland': 0 };
  var FF2 = [['gryde', [], 'Hæld lidt vand eller bouillon ved, og simr under låg i 20 min.'], ['pande', [], 'Steg det hele 5–8 min. ved god varme.'], ['ovnfad', [], 'Kom det i et fad, og bag ved 200 grader i 25 min.'],
    ['suppe', ['1 l bouillon'], 'Hæld bouillonen ved, og kog suppen i 15 min.'], ['lun salat', ['1 hjertesalat'], 'Vend det lune med snittet salat lige før servering.'], ['spyd', ['grillspyd'], 'Sæt det på spyd, og grill eller steg spyddene i 10–12 min.']];
  LA.map(function (l) { return l.concat([MAKS[l[0]] || 0]) }).concat(NYLA).forEach(function (l) {
    if (!l[6]) return;
    ['kylling', 'kyllinglaar', 'okse', 'svin', 'kalkun', 'rejer', 'laks', 'torsk', 'kikaerter', 'tofu'].forEach(function (p) {
      FF2.forEach(function (f) {
        vpar(['peberfrugt', 'squash', 'broccoli', 'gulerod', 'spinat', 'porre', 'groenneb']).forEach(function (vv) {
          var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]), suppe = f[0] === 'suppe';
          nyG(l[0], l[6], l[0], l[1] + ' ' + f[0] + ' med ' + P[p][0] + ', ' + vn + (suppe ? '' : ' – med ' + l[4]), f[0] === 'pande' ? 25 : 40, [P[p][1], V[vv[0]][1], V[vv[1]][1], '1 løg', '1 spsk olie'].concat(l[2], f[1], suppe ? ['brød'] : [l[5]], ['salt']),
            [suppe ? 'Varm brødet lige før servering.' : /tortillas|pitabrød|brød/.test(l[4]) ? 'Varm ' + l[4] + ' lige før servering.' : 'Tilbered ' + l[4] + '.', (P[p][2] === 'veg' ? 'Steg ' : 'Brun ') + P[p][0] + ' med løget i olien.', 'Tilsæt ' + vn + ', og krydr med ' + l[3] + '.', f[2], 'Smag til med salt, og servér' + (suppe ? ' med brød.' : ' med ' + l[4] + '.')],
            P[p][3] + V[vv[0]][2] + V[vv[1]][2] + 12, vegTag(p).concat(['udenlandsk']));
        });
      });
    });
  });
  // Supper
  [['tomat', '2 dåser hakkede tomater'], ['gulerod', '1 kg gulerødder'], ['blomkål', '1 blomkål'], ['broccoli', '2 broccoli'], ['kartoffel-porre', '800 g kartofler og 2 porrer'], ['græskar', '1 kg græskar'], ['ærte', '600 g ærter'], ['svampe', '500 g svampe'], ['linse', '250 g røde linser'], ['peberfrugt', '4 røde peberfrugter'], ['sødkartoffel', '3 søde kartofler'], ['selleri', '1 knoldselleri'], ['pastinak', '800 g pastinakker'], ['rødbede', '800 g rødbeder']].forEach(function (b) {
    [['sprødt bacon', '150 g bacon'], ['croutoner', '3 skiver brød'], ['rejer', '200 g rejer'], ['feta', '100 g feta'], ['ristede kerner', '50 g græskarkerner'], ['pesto', '3 spsk pesto'], ['creme fraiche og purløg', '1 dl creme fraiche og purløg'], ['kyllingestrimler', '300 g kyllingebryst']].forEach(function (t) {
      [['Cremet', '1 dl fløde'], ['Let', '1 dl skyr']].forEach(function (st) {
        nyG('supper', 612, 'Supper', st[0] + ' ' + b[0] + 'suppe med ' + t[0], 35, [b[1], '1 løg', '1 l bouillon', st[1], t[1], 'salt', 'peber'], ['Svits løget.', 'Tilsæt ' + b[0] + ' og bouillon, og kog 20 min., til det er mørt.', 'Blend suppen, og rør ' + st[1].replace(/^1 dl /, '') + ' i.', 'Kom ' + t[0] + ' på, når suppen serveres.'], 18, st[0] === 'Let' ? ['let'] : []);
      });
    });
  });
  // Børnenes favoritter
  var BT2 = [['skinke', '150 g skinke'], ['pepperoni', '100 g pepperoni'], ['kylling', '200 g kogt kylling'], ['majs', '1 dåse majs'], ['ananas', '1 dåse ananas'], ['champignon', '150 g champignon'], ['peberfrugt', '1 peberfrugt'], ['tun', '1 dåse tun'], ['kødsovs', '300 g kødsovs'], ['cherrytomater', '200 g cherrytomater']];
  vpar(BT2.map(function (x) { return x[0] })).forEach(function (vv) {
    var fx = {}; BT2.forEach(function (x) { fx[x[0]] = x[1] });
    [['pizza', '1 portion pizzadej', 'Rul dejen ud på en bageplade.', 'Bag ved 225 grader i 12–15 min.'], ['fuldkornspizza', '1 portion fuldkornspizzadej', 'Rul dejen ud på en bageplade.', 'Bag ved 225 grader i 15 min.'], ['tortillapizza', '4 tortillas', 'Læg tortillaerne på en bageplade.', 'Bag ved 220 grader i 8 min.'], ['pitapizza', '4 pitabrød', 'Læg pitabrødene på en bageplade.', 'Bag ved 220 grader i 8 min.']].forEach(function (pz) {
      nyG('born', 817, 'Unges favoritter', stor(pz[0]) + ' med ' + vv[0] + ' og ' + vv[1], 30, [pz[1], '2 dl tomatsovs', '150 g revet mozzarella', fx[vv[0]], fx[vv[1]]], [pz[2], 'Smør tomatsovs på, og drys ost over.', 'Fordel ' + vv[0] + ' og ' + vv[1] + ' ovenpå.', pz[3]], 18, /skinke|pepperoni|kylling|tun|kødsovs/.test(vv.join()) ? [] : ['vegetar']);
    });
    [['toast', '8 skiver toastbrød', 'Rist toasten i en pande eller toaster, til osten smelter.'], ['wrap', '4 tortillas', 'Rul wrappen stramt sammen, og skær den over.']].forEach(function (b) {
      nyG('born', 817, 'Unges favoritter', stor(b[0]) + ' med ' + vv[0] + ', ' + vv[1] + ' og ost', 10, [b[1], '100 g revet ost', fx[vv[0]], fx[vv[1]]], ['Fordel ost, ' + vv[0] + ' og ' + vv[1] + ' på brødet.', b[2]], 14, []);
    });
  });
  ['kylling', 'hakket', 'polser', 'tun', 'skinke', 'kikaerter'].forEach(function (p) {
    [['tomatsovs', '1 dåse hakkede tomater'], ['ostesovs', '2 dl madlavningsfløde og 100 g revet ost'], ['flødesovs', '2,5 dl madlavningsfløde'], ['pesto', '4 spsk pesto']].forEach(function (sv) {
      ['majs', 'aerter', 'broccoli', 'gulerod', 'peberfrugt'].forEach(function (v) {
        nyG('born', 817, 'Unges favoritter', 'Børnepasta med ' + P[p][0] + ', ' + V[v][0] + ' og ' + sv[0], 25, ['400 g pasta', P[p][1], V[v][1], sv[1]], ['Kog pastaen.', (P[p][2] === 'kød' ? 'Steg ' : 'Varm ') + P[p][0] + ' og ' + V[v][0] + ' på en pande.', 'Hæld ' + sv[0] + ' ved, og varm igennem.', 'Vend pastaen i.'], P[p][3] + V[v][2] + 6, ['billig']);
      });
    });
  });
  // Morgenmad
  var MT = [['banan', '1 banan'], ['blåbær', '100 g blåbær'], ['æble', '1 æble'], ['jordbær', '100 g jordbær'], ['nødder', '30 g nødder'], ['rosiner', '30 g rosiner'], ['kanel', '1 tsk kanel'], ['honning', '1 spsk honning'], ['peanutbutter', '1 spsk peanutbutter'], ['hindbær', '100 g hindbær']];
  vpar(MT.map(function (x) { return x[0] })).forEach(function (vv) {
    var fx = {}; MT.forEach(function (x) { fx[x[0]] = x[1] });
    [['Havregrød', '1 dl havregryn og 2,5 dl mælk', 'Kog havregryn og mælk i 3 min.', 'Ris, korn & grød'], ['Chiagrød', '3 spsk chiafrø og 2 dl mælk', 'Rør chiafrø og mælk, og stil det i køleskabet natten over.', 'Ris, korn & grød'], ['Yoghurtskål', '2 dl yoghurt og 3 spsk müsli', 'Kom yoghurt og müsli i en skål.', 'Æg & hurtigt'], ['Skyrskål', '2 dl skyr og 3 spsk havregryn', 'Kom skyr og havregryn i en skål.', 'Æg & hurtigt']].forEach(function (b) {
      nyG('morgen', 525, b[3], b[0] + ' med ' + vv[0] + ' og ' + vv[1], 10, [b[1], fx[vv[0]], fx[vv[1]]], [b[2], 'Kom ' + vv[0] + ' og ' + vv[1] + ' på.'], 8, ['vegetar']);
    });
  });
  var AE = [['skinke', '75 g skinke'], ['ost', '50 g revet ost'], ['spinat', '50 g spinat'], ['tomat', '1 tomat'], ['champignon', '100 g champignon'], ['bacon', '75 g bacon'], ['purløg', 'purløg'], ['peberfrugt', '½ peberfrugt']];
  vpar(AE.map(function (x) { return x[0] })).forEach(function (vv) {
    var fx = {}; AE.forEach(function (x) { fx[x[0]] = x[1] });
    [['Røræg', 'Rør æggene ved svag varme, til de er cremede.'], ['Omelet', 'Hæld æggene på panden, og steg omeletten ved svag varme.'], ['Æggemuffins', 'Fordel i muffinforme, og bag ved 180 grader i 18 min.']].forEach(function (b) {
      nyG('morgen', 525, 'Æg & hurtigt', b[0] + ' med ' + vv[0] + ' og ' + vv[1], 15, ['4 æg', '1 dl mælk', fx[vv[0]], fx[vv[1]], 'salt', 'peber'], ['Pisk æg og mælk med salt og peber.', 'Steg eller hak ' + vv[0] + ' og ' + vv[1] + ', og kom det i.', b[1]], 12, /skinke|bacon/.test(vv.join()) ? [] : ['vegetar']);
    });
  });
  // Forretter
  var FT = [['rejer', '150 g rejer'], ['røget laks', '100 g røget laks'], ['serranoskinke', '75 g serranoskinke'], ['mozzarella', '1 kugle mozzarella'], ['cherrytomater', '200 g cherrytomater'], ['melon', '¼ melon'], ['oliven', '100 g oliven'], ['feta', '100 g feta'], ['avocado', '1 avocado'], ['agurk', '½ agurk'], ['pesto', '2 spsk pesto'], ['rødbede', '1 kogt rødbede']];
  vpar(FT.map(function (x) { return x[0] })).forEach(function (vv) {
    var fx = {}; FT.forEach(function (x) { fx[x[0]] = x[1] });
    [['Små spyd', 'cocktailpinde', 'Skær det i mundrette stykker, og sæt det på små pinde.'], ['Bruschetta', '1 baguette og 2 spsk olivenolie', 'Rist skiver af baguette, og fordel det på brødet.'], ['Mini-wraps', '2 tortillas og 3 spsk flødeost', 'Smør flødeost på tortillaerne, læg det på, rul dem stramt, og skær i skiver.']].forEach(function (b) {
      nyG('forret', 592, 'Forretter', b[0] + ' med ' + vv[0] + ' og ' + vv[1], 15, [b[1], fx[vv[0]], fx[vv[1]]], [b[2], 'Servér som lille forret eller tapas.'], 18, /rejer|laks|serrano/.test(vv.join()) ? [] : ['vegetar']);
    });
  });
  // Julemad
  [['Andesteg', '1 and (ca. 3 kg)', 'Fyld anden med æbler og svesker, og steg den ved 160 grader i 3 timer.'], ['Flæskesteg', '1,5 kg flæskesteg med svær', 'Rids sværen, gnid med salt, og steg ved 180 grader i 1½ time. Skru op til sværen popper.'], ['Ribbensteg', '2 kg ribbensteg', 'Rids sværen, og steg ved 180 grader i 1½ time. Skru op til sværen popper.'], ['Kalkunbryst', '1 kg kalkunbryst', 'Brun kalkunen, og steg den ved 180 grader til 70 grader i midten.'], ['Andebryst', '3 andebryst', 'Steg andebrysterne på skindsiden i 8 min., vend dem, og steg 4 min. Lad dem hvile.'], ['Gåsesteg', '1 gås (ca. 4 kg)', 'Fyld gåsen med æbler, og steg den ved 160 grader i 3½ time.'], ['Glaseret hamburgerryg', '1,5 kg hamburgerryg', 'Smør ryggen med farin og sennep, og bag den ved 200 grader i 25 min.'], ['Vegetarisk nøddesteg', '200 g nødder, 2 gulerødder, 2 æg og 1 dl rasp', 'Hak nødder og gulerod, rør æg og rasp i, og bag i en form ved 180 grader i 45 min.']].forEach(function (st) {
    [['brunede kartofler', '1 kg små kartofler, 75 g sukker og 30 g smør'], ['hvide kartofler', '1 kg kartofler'], ['kartoffelmos', '1 kg kartofler og 2 dl mælk'], ['hasselbagte kartofler', '1 kg kartofler'], ['flødekartofler', '1 kg kartofler og 3 dl fløde']].forEach(function (k) {
      [['rødkål', '1 rødkål eller 1 glas'], ['grønlangkål', '500 g grønkål'], ['waldorfsalat', '2 æbler, selleri og valnødder'], ['rosenkål', '400 g rosenkål'], ['ovnbagte rodfrugter', '1 kg rodfrugter'], ['rødkålssalat', '¼ rødkål og 2 appelsiner']].forEach(function (g) {
        [['brun sovs', '5 dl stegesky eller bouillon og 1 dl fløde'], ['ribsgelé', '1 glas ribsgelé'], ['tranebærsauce', '1 glas tranebærsauce'], ['flødesovs', '3 dl fløde og 2 dl bouillon']].forEach(function (sv) {
          nyG('julemad', 964, 'Julemad', st[0] + ' med ' + k[0] + ', ' + g[0] + ' og ' + sv[0], 180, [st[1], k[1], g[1], sv[1]], [st[2], 'Tilbered ' + k[0] + '.', 'Lav ' + g[0] + '.', 'Lav ' + sv[0] + ', og servér det hele sammen.'], 60, st[0] === 'Vegetarisk nøddesteg' ? ['vegetar', 'jul'] : ['jul']);
        });
      });
    });
  });
  // Julebag
  var JT = [['kanel', '2 tsk kanel'], ['kardemomme', '2 tsk kardemomme'], ['ingefær', '1 tsk ingefær'], ['nelliker', '½ tsk nelliker'], ['appelsinskal', '1 appelsin'], ['mandler', '75 g mandler'], ['hasselnødder', '75 g hasselnødder'], ['marcipan', '100 g marcipan'], ['nougat', '100 g nougat'], ['mørk chokolade', '100 g mørk chokolade'], ['hvid chokolade', '100 g hvid chokolade'], ['tranebær', '75 g tørrede tranebær'], ['pistacienødder', '50 g pistacienødder'], ['kokos', '50 g kokosmel'], ['sukat', '50 g sukat']];
  vpar(JT.map(function (x) { return x[0] })).forEach(function (vv) {
    var fx = {}; JT.forEach(function (x) { fx[x[0]] = x[1] });
    [['Julesmåkager', '125 g smør, 100 g sukker, 1 æg og 200 g mel', 'Rør smør og sukker, og rør æg og mel i.', 'Sæt små klatter på bagepapir, og bag ved 180 grader i 10 min.'], ['Juleknas', '100 g smør, 100 g sukker, 1 dl fløde og 2 spsk sirup', 'Kog smør, sukker, fløde og sirup til karamel (ca. 10 min.).', 'Hæld i små papirforme, og lad det stivne.'], ['Julekonfekt', '200 g marcipan og 100 g chokolade', 'Rul marcipanen til små kugler.', 'Dyp dem i smeltet chokolade, og lad dem stivne.'], ['Julekugler uden bagning', '150 g havregryn, 75 g smør, 50 g sukker og 2 spsk kakao', 'Rør det hele sammen.', 'Rul små kugler, og stil dem koldt.'], ['Pebernødder', '250 g mel, 125 g sukker, 125 g smør og 1 dl fløde', 'Ælt en dej, og rul tynde pølser.', 'Skær små stykker, og bag ved 200 grader i 8 min.'], ['Brunkager', '125 g smør, 125 g sukker, 1 dl sirup og 300 g mel', 'Smelt smør, sukker og sirup, og rør melet i. Stil dejen koldt.', 'Skær tynde skiver, og bag ved 200 grader i 6–8 min.']].forEach(function (b) {
      nyG('julebag', 969, 'Julebag', b[0] + ' med ' + vv[0] + ' og ' + vv[1], 45, [b[1], fx[vv[0]], fx[vv[1]]], [b[2], 'Rør ' + vv[0] + ' og ' + vv[1] + ' i.', b[3]], 16, ['vegetar', 'jul']);
    });
  });
  // Kager og desserter
  var LK = [['jordbær', '400 g jordbær'], ['hindbær', '300 g hindbær'], ['blåbær', '300 g blåbær'], ['banan', '2 bananer'], ['mango', '1 mango'], ['passionsfrugt', '4 passionsfrugter'], ['chokolade', '150 g chokolade'], ['karamel', '1 dl karamelsovs'], ['citron', '2 citroner'], ['kirsebær', '1 glas kirsebær'], ['nougat', '100 g nougat'], ['kiwi', '3 kiwier']];
  vpar(LK.map(function (x) { return x[0] })).forEach(function (vv) {
    var fx = {}; LK.forEach(function (x) { fx[x[0]] = x[1] });
    [['vaniljecreme', '2,5 dl vaniljecreme'], ['flødeskum', '5 dl piskefløde'], ['mascarponecreme', '250 g mascarpone og 2 dl fløde']].forEach(function (c) {
      nyG('kager', 140, 'Bagning & kager', 'Lagkage med ' + vv[0] + ', ' + vv[1] + ' og ' + c[0], 90, ['3 lagkagebunde', fx[vv[0]], fx[vv[1]], c[1]], ['Læg den første bund på et fad.', 'Fordel ' + c[0] + ', ' + vv[0] + ' og ' + vv[1] + ' i lag mellem bundene.', 'Pynt toppen, og stil kagen koldt i 2 timer.'], 40, ['vegetar']);
    });
    [['Pandekager', '3 æg, 2 dl mel og 4 dl mælk', 'Steg tynde pandekager.'], ['Vafler', '2 æg, 250 g mel, 4 dl mælk og 75 g smør', 'Bag vaflerne i et vaffeljern.'], ['Dessert i glas', '2,5 dl piskefløde og 100 g makroner', 'Pisk fløden, og læg makroner, fløde og frugt i lag i glas.']].forEach(function (b) {
      nyG('dessert', 581, 'Kage & dessert', b[0] + ' med ' + vv[0] + ' og ' + vv[1], 25, [b[1], fx[vv[0]], fx[vv[1]]], [b[2], 'Servér med ' + vv[0] + ' og ' + vv[1] + '.'], 18, ['vegetar']);
    });
  });
  // Smoothies
  var SMF = [['banan', '1 banan'], ['jordbær', '150 g jordbær'], ['blåbær', '150 g blåbær'], ['mango', '150 g mango'], ['ananas', '150 g ananas'], ['hindbær', '150 g hindbær'], ['æble', '1 æble'], ['pære', '1 pære'], ['appelsin', '1 appelsin'], ['kiwi', '2 kiwier'], ['fersken', '1 fersken'], ['kirsebær', '150 g kirsebær']];
  var SMB = [['yoghurt', '2 dl yoghurt'], ['mælk', '2 dl mælk'], ['havredrik', '2 dl havredrik'], ['skyr', '2 dl skyr'], ['spinat og vand', '50 g spinat og 2 dl vand']];
  for (var a1 = 0; a1 < SMF.length; a1++) for (var a2 = a1 + 1; a2 < SMF.length; a2++) for (var a3 = a2 + 1; a3 < SMF.length; a3++) SMB.forEach(function (bs) {
    var f = [SMF[a1], SMF[a2], SMF[a3]];
    nyG('smoothie', 968, 'Smoothies', 'Smoothie med ' + navnliste(f.map(function (x) { return x[0] })) + ' – ' + bs[0], 5, f.map(function (x) { return x[1] }).concat([bs[1]]), ['Skær frugten i stykker.', 'Blend det hele glat med ' + bs[0] + '.', 'Drik den med det samme.'], 14, ['vegetar', 'hurtig']);
  });

  // 29) Flere danske retter og billige danske retter (ejeren 4.12.2026: »Find flere danske opskrifter og billigretter«)
  SKAB = 'dkbillig';
  [['hakket svinekød', '500 g hakket svinekød', 16], ['pølser', '8 pølser', 14], ['medisterpølse', '600 g medisterpølse', 22], ['æg', '8 æg', 12], ['fiskefrikadeller', '8 færdige fiskefrikadeller', 18], ['kyllingeoverlår', '800 g kyllingeoverlår', 18], ['bacon', '200 g bacon', 12], ['hakket kalkun', '500 g hakket kalkun', 20]].forEach(function (p) {
    vpar(['gulerod', 'porre', 'kaal', 'aerter', 'blomkaal', 'groenneb']).forEach(function (vv) {
      var vn = navnliste([V[vv[0]][0], V[vv[1]][0]]), aeg = p[0] === 'æg';
      [['Biksemad', 'Skær kogte kartofler i tern, og steg dem sprøde på panden.', '800 g kogte kartofler', 'Servér med rødbeder og et spejlæg eller ketchup.'],
       ['Ovnret', 'Skær kartofler i tynde skiver, og læg dem i et fad med fløde.', '1 kg kartofler og 2 dl madlavningsfløde', 'Bag ved 200 grader i 40 min., til kartoflerne er møre.'],
       ['Stuvning', 'Lav en hvid sovs af smør, mel og mælk.', '30 g smør, 3 spsk mel, 5 dl mælk og 1 kg kartofler', 'Vend det i sovsen, og servér med kogte kartofler og persille.'],
       ['Hverdagsgryde', 'Svits løg i en gryde, og hæld 4 dl bouillon ved.', '4 dl bouillon, 2 spsk mel og 1 kg kartofler', 'Jævn gryden med mel, og servér med kartofler.'],
       ['Lun kartoffelsalat', 'Kog små kartofler, og halvér dem.', '1 kg nye kartofler, 1 dl creme fraiche og 1 spsk sennep', 'Vend det hele i creme fraiche og sennep, og servér lunt.']].forEach(function (t) {
        nyG('dkbillig', 9999, 'Billigt & sundt', t[0] + ' med ' + p[0] + ', ' + vn, 40, [p[1], V[vv[0]][1], V[vv[1]][1], '1 løg', t[2], 'salt', 'peber', 'persille'],
          [t[1], aeg ? 'Kog eller steg æggene.' : 'Steg ' + p[0] + ' gyldent på en pande.', 'Tilsæt ' + navnliste(['løg', V[vv[0]][0], V[vv[1]][0]]) + ', og steg 5 min.', t[3]], p[2] + V[vv[0]][2] + V[vv[1]][2] + 6, ['billig', 'dansk']);
      });
    });
  });

  var plads = MAAL - STD_OPSKRIFTER.length;
  if (plads <= 0) return;
  // Bland grundtyperne, så det ikke bliver 500 wokretter i træk
  var grupper = {}; ud.forEach(function (o) { var k = o._t; (grupper[k] = grupper[k] || []).push(o) });
  // inden for hver grundtype: spred kød/fisk/grønt, så det ikke er samme ret mange gange i træk
  Object.keys(grupper).forEach(function (k) { var g = grupper[k], n = g.length, st = 0; for (var i = 0; i < n; i++) g[i]._s = ((i * 7919) % n); g.sort(function (a, b) { return a._s - b._s }) });
  var nogler = Object.keys(grupper), valgt = [], i = 0;
  // hurtig udgave (4.12.2026): pegere i stedet for shift(), som var meget langsom med mange tusinde retter
  var peg = {}, tilbage = ud.length; nogler.forEach(function (k) { peg[k] = 0 });
  while (valgt.length < plads && tilbage > 0) { var k = nogler[i++ % nogler.length]; if (peg[k] < grupper[k].length) { valgt.push(grupper[k][peg[k]++]); tilbage-- } }
  valgt.forEach(function (o) { if (typeof CA_PRIS === 'object') CA_PRIS[o.id] = o._pris; delete o._pris; delete o._t; delete o._s; STD_OPSKRIFTER.push(o) });
})();

// ===== Lignende billeder (version 77) =====
// Ejeren 3.12.2026: »Find de billeder der mangler under opskrifter«. Retter uden eget billede får et billede af samme slags ret
// (fx alle triflier et trifli-billede). De markeres i FOTO_LIGNENDE, så appen skriver »Billedet viser en lignende ret«.
var FOTO_LIGNENDE = {};
(function () {
  if (typeof STD_OPSKRIFTER === 'undefined') return;
  var sti = {}; STD_OPSKRIFTER.forEach(function (o) { if (o.foto) sti[o.foto.split('/').pop().replace(/\.jpg$/, '')] = o.foto });
  var R = [
    // version 87: de små grupper fyldt op
    [/^Biksemad med/i, 'biksemad'], [/^Ovnret med/i, 'd-floedekartofler'], [/^Stuvning med/i, 'd-hvidkaal'], [/^Hverdagsgryde med/i, 'd-gullaschmos'], [/^Lun kartoffelsalat med/i, 'd-poelserkartoffelsalat'],
    [/^Crostini med/i, 'k-tomatsalsa'], [/^Gratin med/i, 'k-ovnbagt-pastaret-med-hakket-oksekoed'], [/^(Tarteletter|Butterdejskurve|Mini-tærter) med/i, 'taerte'], [/^Blinis med/i, 'pandekager'],
    [/^(Indisk|Thai|Kinesisk|Japansk|Koreansk|Vietnamesisk|Indonesisk) suppe/i, 'nudelsuppe'], [/^\S+ suppe med/i, 's-minestrone'],
    [/^\S+ lun salat med (kylling|kyllingelår|kalkun|oksekød|svinekød)/i, 'k-asiatisk-salat-med-foraarsloeg'], [/^\S+ lun salat/i, 's-tabbouleh'], [/^(Tysk|Svensk|Norsk|Polsk|Engelsk|Ungarsk|Brasiliansk|Tyrkisk|Portugisisk|Indonesisk|Vestafrikansk|Russisk|Indisk|Thai|Kinesisk|Japansk|Koreansk|Vietnamesisk|Mellemøstlig|Marokkansk|Fransk|Spansk|Amerikansk|Mexicansk) spyd/i, 'u-kebab'],
    [/^Tysk /i, 'd-gullaschmos'], [/^Svensk /i, 'kodboller'], [/^Norsk /i, 's-torsk'], [/^Polsk /i, 'b2-kaalruller'], [/^Engelsk (gryde|pande|ovnfad)/i, 'k-shepherd-s-pie'], [/^Ungarsk /i, 'd-gullasch'],
    [/^Brasiliansk /i, 'k-kylling-i-karry-med-kokosmaelk'], [/^Tyrkisk /i, 'u-kebab'], [/^Portugisisk /i, 'd-kylling'], [/^Indonesisk /i, 'w-nasigoreng'], [/^Vestafrikansk /i, 'chili'], [/^Russisk /i, 'k-pasta-med-oksekoed-i-strimler-i-floedeso'],
    [/^Børnepasta .* tomatsovs/i, 'f-tomatpasta'], [/^Børnepasta .* ostesovs/i, 'ostesovs'], [/^Børnepasta .* flødesovs/i, 'kyllingpasta'], [/^Børnepasta .* pesto/i, 'pesto'],
    [/^(Pizza|Fuldkornspizza) med/i, 'pizza'], [/^(Tortillapizza|Pitapizza) med/i, 'std-tortillapizza'], [/^Toast med .* og ost$/i, 'f-ostetoast'], [/^Wrap med/i, 'wraps'],
    [/^Havregrød med/i, 'havregrod'], [/^(Chiagrød|Yoghurtskål|Skyrskål) med/i, 's-overnight'], [/^Røræg med/i, 'f-roraeg'], [/^Æggemuffins med/i, 'b2-aeg-i-ovn'],
    [/^Mini-wraps med/i, 'wraps'], [/^(Små spyd|Bruschetta) med/i, 'k-tomatsalsa'],
    [/^Andesteg med/i, 'k-andesteg'], [/^(Flæskesteg|Ribbensteg) med/i, 'd-flaeskesteg'], [/^(Kalkunbryst|Andebryst|Gåsesteg) med/i, 'k-andesteg'], [/^Glaseret hamburgerryg med/i, 'd-hamburgerryg'], [/^Vegetarisk nøddesteg/i, 'rodfrugter'],
    [/^Julesmåkager/i, 'b-cookies'], [/^Juleknas/i, 'd-romkugler'], [/^Julekonfekt/i, 'd-romkugler'], [/^Julekugler/i, 'b-havregrynskugler'], [/^Pebernødder med/i, 'd-pebernoedder'], [/^Brunkager med/i, 'honningkager'],
    [/^Lagkage med/i, 'd-lagkage'], [/^Pandekager med/i, 'pandekager'], [/^Vafler med/i, 'b-vafler'], [/^Dessert i glas med/i, 'trifli'],
    [/^Smoothie med .*spinat/i, 'sm-groen'], [/^Smoothie med .*jordbær/i, 'sm-jordbaer'], [/^Smoothie med .*blåbær/i, 'sm-blaabaer'], [/^Smoothie med .*hindbær/i, 'sm-hindbaer'], [/^Smoothie med .*kiwi/i, 'sm-kiwi'], [/^Smoothie med .*(mango|ananas)/i, 'sm-tropisk'], [/^Smoothie med/i, 'sm-skovbaer'],
    [/^(Cremet|Let) tomatsuppe/i, 'tomatsuppe'], [/^(Cremet|Let) (gulerod|græskar|sødkartoffel)suppe/i, 's-gulerodssuppe'], [/^(Cremet|Let) (blomkål|selleri|pastinak)suppe/i, 's-blomkaalssuppe'], [/^(Cremet|Let) broccolisuppe/i, 'broccolisuppe'],
    [/^(Cremet|Let) kartoffel-porresuppe/i, 'porresuppe'], [/^(Cremet|Let) ærtesuppe/i, 'aertesuppe'], [/^(Cremet|Let) svampesuppe/i, 'svampesuppe'], [/^(Cremet|Let) linsesuppe/i, 'linsesuppe'], [/^(Cremet|Let) (peberfrugt|rødbede)suppe/i, 'tomatsuppe'],
    // version 85: forretter, salater og desserter
    [/^(Spinat|Rucola|Hjerte|Grønkål|Spidskål)salat med/i, 'k-vandmelonsalat-med-feta-og-oliven'], [/^(Mørdejstærte|Butterdejstærte) med/i, 'bg-aebletaerte'], [/^Bagte (æbler|pærer|ferskner|bananer|blommer|ananas) med/i, 'f-bagtaeble'],
    [/^Cheesecake i glas/i, 'bg-cheesecake'], [/^Mousse med/i, 'chokomousse'], [/^Yoghurtdessert/i, 's-overnight'], [/^Rugbrødsbidder/i, 'rugbrodaeg'], [/^Fyldte æg/i, 'd-aeggesalat'], [/^(Vaniljeis|Chokoladeis|Jordbæris|Citronsorbet) med/i, 'frugtsalat'],
    // version 83: danske retter
    [/^Hakkebøffer med/i, 'std-hakkeboef'], [/^Krebinetter med/i, 'd-krebinet'], [/^Karbonader med/i, 'karbonader'], [/^Medisterpølse med/i, 'd-medister'], [/^Svinekoteletter med/i, 'd-koteletmos'],
    [/^Mørbradbøffer med/i, 'k-pasta-med-oksekoed-i-strimler-i-floedeso'], [/^(Kyllingebryst|Kogt kylling) med/i, 'd-kylling'], [/^Kalvelever med/i, 'd-kalvelever'], [/^Kogt hamburgerryg med/i, 'd-hamburgerryg'],
    [/^Fiskefrikadeller med/i, 'std-fiskefrikadeller'], [/^Stegt rødspætte med/i, 'd-roedspaette'], [/^Kogt torsk med/i, 'd-torsksennep'], [/^Flæskesteg med/i, 'd-flaeskesteg'], [/^Stegte sild med/i, 'd-stegtesild'],
    [/^(Hønsekødsuppe|Oksekødsuppe) med/i, 'd-hoensekoedsuppe'], [/^Kartoffel-porresuppe/i, 'porresuppe'], [/^(Blomkålssuppe|Sellerisuppe|Aspargessuppe) med/i, 's-blomkaalssuppe'], [/^Grønkålssuppe/i, 'kaalsuppe'], [/^Hvidkålssuppe/i, 'd-hvidkaalssuppe'],
    [/^(Gammeldags oksegryde|Kalvegryde|Svinegryde) med/i, 'd-gullaschmos'], [/^(Kyllingegryde|Pølsegryde) med/i, 'k-lammegryde'],
    [/^Smørrebrød med æg og rejer/i, 'd-rejemad'], [/^Smørrebrød med (leverpostej|dyrlægens)/i, 'd-leverpostej'], [/^Smørrebrød med roastbeef/i, 'k-roastbeef'], [/^Smørrebrød med kartofler/i, 'd-kartoffelmad'],
    [/^Smørrebrød med marinerede sild/i, 'k-mormors-sild'], [/^Smørrebrød med hønsesalat/i, 'd-hoensesalat'], [/^Smørrebrød med (fiskefilet|røget laks)/i, 'd-stjerneskud'], [/^Smørrebrød med pariserbøf/i, 'u-pariser'], [/^Smørrebrød/i, 'rugbrodaeg'],
    [/^Rødgrød med/i, 'd-roedgroed'], [/^Æblegrød med/i, 'd-aeblegroed'], [/^Rabarbergrød med/i, 'd-rabarbergroed'], [/^(Stikkelsbærgrød|Blommegrød|Kirsebærgrød) med/i, 'd-roedgroed'],
    // version 80: skabelonerne fra 4.12.2026
    [/^Sandkage med chokolade|^Kage i (bradepande|springform) med chokolade/i, 'bg-chokoladekage'], [/^(Sandkage|Kage i|Yoghurtkage|Saftig kage) med citron/i, 'bg-citronkage'],
    [/^(Sandkage|Kage i|Yoghurtkage|Saftig kage) med banan/i, 'bg-banankage'], [/^(Sandkage|Kage i|Yoghurtkage|Saftig kage) med rabarber/i, 'bg-rabarberkage'], [/^(Sandkage|Kage i|Yoghurtkage|Saftig kage) med gulerod/i, 'b-gulerodskage'],
    [/^(Sandkage|Kage i|Yoghurtkage|Saftig kage) med (mandel|hasselnød)/i, 'bg-noeddekage'], [/^(Sandkage|Kage i|Yoghurtkage|Saftig kage) med æble/i, 'bg-aebletaerte'], [/^Sandkage/i, 'bg-sandkage'], [/^(Kage i|Yoghurtkage|Saftig kage)/i, 'bg-marmorkage'], [/^Muffinskage/i, 'b-muffins'],
    [/^Havrekager/i, 'bg-havrekager'], [/^Snitter/i, 'd-hindbaersnitter'], [/^Kagebarer/i, 'bg-muslibarer'], [/^Kugler uden bagning/i, 'b-havregrynskugler'],
    [/^Boller af hvedemel/i, 'bg-boller'], [/^Boller af/i, 'bg-grovboller'], [/^Brød i form af speltmel/i, 'k-speltbroed'], [/^(Brød i form|Flutes) af/i, 'bg-franskbroed'],
    [/^Billig pasta .* i tomatsovs/i, 'f-tomatpasta'], [/^Billig pasta .* i ostesovs/i, 'ostesovs'], [/^Billig pasta .* i flødesovs/i, 'pasta-bacon-fløde'], [/^Billig pasta .* i karrysovs/i, 'p-pastasalat-karry'],
    [/^Billig risret/i, 'w-groentris'], [/^Billigt kartoffelfad/i, 'd-floedekartofler'], [/^Billigt tortillafad/i, 'k-enchiladas-pulled-pork'],
    [/^Let ovnret med laks/i, 'laks-ovn'], [/^Let ovnret med (torsk|sej|rejer)/i, 's-torsk'], [/^Let ovnret med (kylling|kalkun)/i, 'k-grillet-kyllingebryst'], [/^Let ovnret/i, 'rodfrugter'],
    [/^Let wok uden ris med tofu/i, 'w-tofu'], [/^Let wok uden ris med rejer/i, 'w-rejer'], [/^Let wok uden ris med (kylling|kalkun)/i, 'w-cashew'], [/^Let wok uden ris/i, 'w-tofu'],
    [/^Indisk .* (kikærter)/i, 's-chana'], [/^Indisk/i, 'u-butterchicken'], [/^Thai/i, 'k-kylling-i-karry-med-kokosmaelk'], [/^Mexicansk/i, 'u-fajitas'], [/^Italiensk/i, 'f-tomatpasta'], [/^Græsk/i, 'u-kebab'],
    [/^Marokkansk/i, 'k-lammegryde'], [/^Japansk/i, 'w-teriyaki'], [/^Koreansk/i, 'k-oksekoed-med-sesamfroe'], [/^Kinesisk (gryde|pande|ovnfad)/i, 'chowmein'], [/^Mellemøstlig/i, 's-tabbouleh'],
    [/^Fransk/i, 'k-pasta-med-oksekoed-i-strimler-i-floedeso'], [/^Spansk/i, 'w-nasigoreng'], [/^Amerikansk/i, 'k-pulled-pork'], [/^Vietnamesisk/i, 'w-krapao'],
    [/^Gryde med (bønner|kikærter|røde linser) i (tomat|kokos)/i, 'chili'], [/^Gryde med .* i kokos og karry/i, 'k-kylling-i-karry-med-kokosmaelk'], [/^Gryde med .* i tomat og paprika/i, 'd-gullaschmos'],
    [/^Gryde med .* i (fløde og sennep|champignon og fløde)/i, 'd-kalvefrikasse'], [/^Gryde med .* i rodfrugter/i, 'k-lammegryde'],
    [/^Fyldte peberfrugter/i, 'd-fyldtpeber'], [/^Fyldte bagekartofler/i, 'bagtekartofler'], [/spyd med/i, 'u-kebab'], [/^Bøffer med/i, 'std-hakkeboef'], [/^(Kyllingefrikadeller|Kalkunbøffer|Frikadeller) med/i, 'std-frikadeller'],
    [/trifli/i, 'trifli'], [/muffins/i, 'b-muffins'], [/^småkager|cookies/i, 'b-cookies'], [/crêpes|pandekage/i, 'pandekager'], [/crumble/i, 'aeblecrumble'],
    [/mousse/i, 'chokomousse'], [/fromage/i, 'k-citronfromage'], [/crème brûlée/i, 'k-creme-brulee'], [/frugtsalat/i, 'frugtsalat'], [/brownie/i, 'b-brownies'],
    [/kanelsnegle|kanelbullar/i, 'b-kanelsnegle'], [/gulerodskage/i, 'b-gulerodskage'], [/scones/i, 'b-scones'], [/drømmekage/i, 'k-droemmekage'], [/vaniljekranse/i, 'vaniljekranse'], [/honningkage/i, 'honningkager'],
    [/hvedeboller|morgenboller|grove boller/i, 'b-boller'], [/rugbrød \(|hjemmebagt rugbrød/i, 'k-rugbroed'],
    [/ramen/i, 'ramen'], [/laksa/i, 'laksa'], [/\bpho\b/i, 'phoboi'], [/nudelsuppe|wonton/i, 'nudelsuppe'],
    [/linse.*suppe|harira|mercimek/i, 'linsesuppe'], [/tomatsuppe|gazpacho/i, 'tomatsuppe'], [/kartoffel.*suppe/i, 'd-kartoffelsuppe'], [/ærtesuppe/i, 'aertesuppe'],
    [/svampesuppe/i, 'svampesuppe'], [/broccolisuppe/i, 'broccolisuppe'], [/gulerodssuppe/i, 's-gulerodssuppe'], [/gullaschsuppe/i, 'k-gulashsuppe'],
    [/^billig suppe|minestrone|grøntsagssuppe|bønnesuppe|hvidkålssuppe|pasta e fagioli/i, 's-minestrone'],
    [/^tofu i (soja|sød|teriyaki|østers|peanut)/i, 'w-tofu'], [/^rejer i (soja|sød|teriyaki|østers|peanut)/i, 'w-rejer'], [/^oksekød i (soja|sød|teriyaki|østers|peanut)/i, 'w-broccolibeef'],
    [/^svinekød i (soja|sød|teriyaki|østers|peanut)/i, 'w-ingefaersvin'], [/^(kylling|kalkun) i teriyaki/i, 'w-teriyaki'], [/^(kylling|kalkun) i (soja|sød|østers|peanut)/i, 'w-cashew'],
    [/^(torsk|sej|rejer) i .*karry/i, 'fisk-karry'], [/^æg i .*karry/i, 'aeg-curry'], [/^kikærter i .*karry|chana/i, 's-chana'], [/^røde linser i .*karry|dal\b|dhal/i, 'dhal'], [/ i (gul|rød|grøn) karry| i tomatkarry/i, 'kyllingkarry'],
    [/butter chicken|murgh makhani|tikka masala/i, 'u-butterchicken'], [/kung pao/i, 'w-kungpao'], [/sursød/i, 'w-sursoed'], [/mapo/i, 'w-mapo'], [/chow mein/i, 'chowmein'], [/pad thai/i, 'padthai'],
    [/^tærte|quiche/i, 'taerte'], [/^omelet/i, 'omelet'], [/^æggekage/i, 'std-aeggekage'], [/shakshuka/i, 'shakshuka'],
    [/^gratin med (laks|sej|torsk)|fiskegratin/i, 'fiskegratin'], [/^gratin med .*pasta$/i, 'k-ovnbagt-pastaret-med-hakket-oksekoed'],
    [/risotto.*(svamp|champignon)/i, 'k-risotto-med-svampe-og-parmesan'], [/risotto.*bacon/i, 'k-baconrisotto'], [/risotto/i, 'k-risotto-klassisk'],
    [/^wraps med (kylling|kalkun)/i, 'k-wraps-med-spicy-kylling'], [/^wraps/i, 'wraps'], [/fajitas/i, 'u-fajitas'], [/burrito/i, 'u-burrito'], [/quesadilla/i, 'quesadilla'], [/tacos/i, 'tacos'],
    [/^pastasalat med tun/i, 'tunpastasalat'], [/^pastasalat.*(pesto|feta|halloumi)/i, 'mozzpastasalat'], [/^pastasalat/i, 'fetapastasalat'],
    [/^pasta med tun/i, 'tunpasta'], [/^pasta med rejer/i, 'rejepasta'], [/^pasta med bacon/i, 'pasta-bacon-fløde'], [/^pasta med kylling/i, 'kyllingpasta'], [/^pasta med hakket/i, 'spaghetti'],
    [/^pasta med champignon/i, 'svampepasta'], [/^pasta med .*pesto/i, 'pesto'], [/^pasta med feta/i, 'fetapasta'],
    [/^(ovnfad med|ovnbagt) (laks|torsk|sej)/i, 'laks-ovn'], [/^(ovnfad med pølser|pølser i ovn)/i, 'ovnpoelser'], [/^(ovnfad med (kylling|kalkun)|(kylling|kyllingelår|kalkun) i ovn)/i, 'k-grillet-kyllingebryst'],
    [/^(ovnfad med|(halloumi|kikærter) i ovn)/i, 'f-ovnkartofler'],
    [/^(bowl|skål) med .* og (ris|nudler),/i, 'u-poke'], [/^(bowl|skål) med .* og (bulgur|couscous),/i, 's-tabbouleh'],
    [/^(salat|let) .*\b(tun)\b/i, 'tunsalat'], [/^(salat|let|forretssalat) .*rejer/i, 'k-salat-med-rejer-og-avocado'], [/^(salat|let) .*(kylling|kalkun).*(salat|bulgur|quinoa|pasta|ris)/i, 'k-asiatisk-salat-med-foraarsloeg'],
    [/^salat .*(bulgur|quinoa)/i, 's-tabbouleh'], [/rødbeder og feta|linsesalat/i, 's-linsesalat'], [/på blomkålsris/i, 'w-groentris'],
    [/^billig tomatgryde med (bønner|kikærter|røde linser)/i, 'chili'], [/^billig tomatgryde med hakket/i, 'b2-chili-con-carne-billig'], [/på panden med stegte kartofler/i, 'biksemad'],
    [/^(squash|blomkål|pastinak|selleri|knoldselleri)[- ]?suppe/i, 's-blomkaalssuppe'], [/^Pasta med .*flødesovs/i, 'pasta-bacon-fløde'], [/^Pasta med .*tomatsovs/i, 'f-tomatpasta'], [/^Pasta med .*pesto/i, 'pesto'], [/^Pasta med/i, 'citronpasta'],
    [/^Gratin med .*kartofler/i, 'd-floedekartofler'], [/^Let (laks|torsk|sej)/i, 's-torsk'], [/^Let æg/i, 'd-aeggesalat'], [/^Let (kylling|kalkun)/i, 'k-asiatisk-salat-med-foraarsloeg'], [/^Let (tofu|kikærter)/i, 's-tabbouleh'],
    [/^Salat med (kylling|kalkun|okse|svin|skinke|bacon)/i, 'k-asiatisk-salat-med-foraarsloeg'], [/^Salat med/i, 's-tabbouleh'], [/^Forretssalat/i, 'k-vandmelonsalat-med-feta-og-oliven'],
    [/^Billig tomatgryde/i, 'd-gullaschmos'], [/^Fyldte squash/i, 'd-fyldtpeber'], [/^Panna cotta/i, 'k-creme-brulee'], [/hakkebøf/i, 'std-hakkeboef'], [/kødboller/i, 'kodboller'],
    [/chili con carne|chili sin carne|bønnechili/i, 'chilicon'], [/falafel/i, 'falafel'], [/hummus/i, 's-hummus'], [/ratatouille/i, 's-ratatouille'], [/kebab|gyros|shawarma|souvlaki/i, 'u-kebab'],
    [/frikadeller/i, 'frikadeller'], [/lasagne/i, 'lasagne'], [/pizza/i, 'pizza'], [/burger/i, 'burger'], [/stegte ris|nasi goreng|yangzhou/i, 'stegtris'], [/gullasch/i, 'd-gullasch'],
    [/stegt flæsk/i, 'std-stegt-flaesk'], [/andesteg|helstegt and/i, 'k-andesteg'], [/rødkål/i, 'k-roedkaal'], [/brunede kartofler/i, 'k-brunede-kartofler']
  ];
  STD_OPSKRIFTER.forEach(function (o) {
    if (o.foto) return;
    for (var i = 0; i < R.length; i++) if (R[i][0].test(o.navn) && sti[R[i][1]]) { o.foto = sti[R[i][1]]; FOTO_LIGNENDE[o.id] = 1; return }
  });
  // version 89: sidste runde – søgeord og til sidst kategori, så alle retter får et billede af en lignende ret
  var R2 = [
    [/gløgg/i, 'sm-skovbaer'], [/palak|saag/i, 'kyllingkarry'], [/bagt feta/i, 'fetapasta'], [/bourguignon/i, 'd-gullaschmos'], [/stroganoff/i, 'k-pasta-med-oksekoed-i-strimler-i-floedeso'], [/bibimbap/i, 'u-poke'], [/kibbeh/i, 'kodboller'], [/engelsk morgenmad/i, 'spejlaeg'], [/vafler/i, 'b-vafler'], [/bobotie/i, 'lasagne'], [/kimchi/i, 's-hvidkaalssalat'],
    [/carbonara/i, 'carbonara'], [/lasagne|pastitsio|moussaka|giouvetsi/i, 'lasagne'], [/gratin|dauphinois|flødekartofler|laxpudding|jansson/i, 'd-floedekartofler'],
    [/(fisk|torsk|sej|rejer).*(karry|curry)|(karry|curry).*(fisk|rejer)/i, 'fisk-karry'], [/karry|curry|korma|vindaloo|massaman|panang|tikka|tagine|rendang|biryani|pulao|khichdi|keema|misir|doro wat|paprikash|ají de gallina|mole/i, 'kyllingkarry'],
    [/ramen/i, 'ramen'], [/tom yum|tom kha|misosuppe|hot and sour|ægblomst|asiatisk suppe|nudler i bouillon|udon/i, 'nudelsuppe'], [/borsjtj|rødbedesuppe/i, 'tomatsuppe'], [/suppe|zurek|caldo|avgolemono|pot-au-feu|labskovs/i, 's-minestrone'],
    [/nudler|yakisoba|japchae|pad see ew|chow|sukiyaki|pad thai/i, 'chowmein'],
    [/tofu/i, 'w-tofu'], [/okse.*(østers|broccoli|sort|sichuan|bulgogi|sukiyaki)|bulgogi|galbi/i, 'w-broccolibeef'], [/svin.*(ingefær|sort|østers|chop)|char siu|thit kho/i, 'w-ingefaersvin'],
    [/teriyaki|gochujang|dakgalbi|adobo|sesamkylling|honning-sesam|appelsinkylling|yakitori/i, 'w-teriyaki'], [/cashew|østerssovs|sort ?bønne|bambusskud|chop suey|kra pao|ingefær og forårsløg|sød og sur|sursød/i, 'w-cashew'],
    [/forårsrul|lumpia|dumpling|gyoza|pelmeni|pierogi|samosa|empanada/i, 'k-kibinai'], [/sushi|onigiri|skål med laks|laks og ris i skål/i, 'u-poke'],
    [/nachos/i, 'u-nachos'], [/burrito/i, 'u-burrito'], [/enchilada/i, 'k-enchiladas-pulled-pork'], [/fajita/i, 'u-fajitas'], [/taco/i, 'tacos'], [/wrap/i, 'wraps'],
    [/schnitzel|tonkatsu|katsu|kiev|parmigiana|kotlet|paneret kotelet/i, 'd-wienerschnitzel'], [/hotdog|currywurst|pølse/i, 'u-hotdog'],
    [/asado|chimichurri|steak|bøf med pommes|lomo saltado|mager oksebøf/i, 'k-culotte'], [/oksesteg|kalvesteg|grydesteg|sauerbraten|rouladen|søndagssteg|oksebryst|ossobuco|osso buco|saltimbocca/i, 'd-oksesteg'], [/kleftiko|lam/i, 'k-lammegryde'],
    [/frikassé|fricassé|tartelet/i, 'd-frikasse'], [/lindström|pariserbøf/i, 'u-pariser'], [/köttbullar|kjøttkaker|kofta|köfte|kefta|albóndigas|kødbolle|boller i|kyllingeboller|fiskeboller|grøntsagsboller/i, 'kodboller'], [/frikadelle|bøffer/i, 'frikadeller'],
    [/kålrul|golabki|kålroulet|kålpudding|bigos|brunkål|hvidkål/i, 'b2-kaalruller'],
    [/sild/i, 'd-stegtesild'], [/rødspætte|stjerneskud/i, 'd-roedspaette'], [/muslinger|moules/i, 'muslinger'], [/rejer|gambas/i, 'rejer-ris'], [/paneret fisk|fiskefilet/i, 'd-fiskefilet'], [/laks/i, 'laks-ovn'],
    [/torsk|sej|makrel|plukfisk|ceviche|moqueca|bacalhau|fisk|torskerogn/i, 's-torsk'],
    [/tærte|quiche|spanakopita|tarte|pie\b|pastilla/i, 'taerte'], [/hyrdetærte|shepherd|kødtærte/i, 'k-shepherd-s-pie'],
    [/naan|focaccia|majsbrød|pão de queijo|lángos|brød\b/i, 'bg-franskbroed'], [/lagkage|roulade/i, 'd-lagkage'], [/banankage/i, 'bg-banankage'], [/citronkage|citronmåne/i, 'bg-citronkage'], [/ostekage|cheesecake/i, 'bg-cheesecake'],
    [/tiramisu/i, 'trifli'], [/æblekage|æblestrudel|tarte tatin|æblesmuldre/i, 'd-aeblekage'], [/kringle|baklava|pastéis|alfajores|churros|fastelavn|julestjerner|kanelkage|sandkage|julekage|kage/i, 'bg-sandkage'],
    [/fondant|chokoladekage/i, 'bg-chokoladekage'], [/is\b|vaniljeis|parfait|banansplit|banana split|bær med|jordbær med/i, 'frugtsalat'],
    [/risengrød|risalamande/i, 'risengrod'], [/øllebrød/i, 'std-oellebroed'], [/grød|müsli|yoghurt med|skyr med|grødboller/i, 'havregrod'],
    [/menemen|tortilla española|kartoffelomelet|æggetortilla/i, 'k-spansk-kartoffeltortilla'], [/skidne æg|æg og|æg med|æg på|røræg|omelet/i, 'f-roraeg'],
    [/milkshake|smoothie/i, 'sm-jordbaer'], [/raita|tzatziki|dressing/i, 'tzatziki'], [/sovs/i, 'so-brun'], [/baba ganoush|hummus|zaalouk|dip/i, 's-hummus'],
    [/polenta|risotto|arancini/i, 'k-risotto-klassisk'], [/pizza|calzone/i, 'pizza'], [/sandwich|banh mi|toast|croque|rugbrød med|kartoffelmad|knækbrød/i, 'd-bofsandwich'],
    [/pytt i panna|biksemad|kartofler med|patatas|kartoffelpuffer|pommes frites/i, 'biksemad'], [/kartoffelsalat/i, 'd-kartoffelsalat'],
    [/rajma|feijoada|bønne|chili/i, 'chili'], [/linse|koshari|mujaddara/i, 'dhal'], [/kikærte|chana/i, 's-chana'],
    [/gnocchi/i, 'gnocchitomat'], [/arrabbiata/i, 'arrabbiata'], [/aglio/i, 'aglio'], [/makaroni|mac/i, 'b-makaroni-ost'], [/pasta|spaghetti|penne|orzo|cacio|amatriciana|puttanesca|tagliatelle|spätzle/i, 'spaghetti'],
    [/konfekt|kugler|marcipan|nougat|kokostop/i, 'd-romkugler'], [/småkager|brunkager|snitter|fedtebrød|kransekage|sirupskager|pebernødder/i, 'b-cookies'],
    [/sylte|leverpostej/i, 'jm-leverpostej'], [/salat/i, 'k-asiatisk-salat-med-foraarsloeg'], [/blomkål|aubergine|gemista|squash|grøntsag/i, 's-ratatouille'],
    [/ris\b|ris med|risret|paella|arroz|maqluba|jollof|pulao/i, 'w-groentris'], [/kylling/i, 'k-grillet-kyllingebryst'], [/svin|nakke|mørbrad|spareribs|flæsk|skinke|bacon/i, 'k-pulled-pork'], [/okse|kalv|gullasch|gryde/i, 'd-gullaschmos']];
  var KAT = { 'Kød & fars': 'std-hakkeboef', 'Fisk': 'laks-ovn', 'Grønt & vegetar': 's-ratatouille', 'Supper': 's-minestrone', 'Kage & dessert': 'frugtsalat', 'Bagning & kager': 'bg-sandkage', 'Julebag': 'honningkager', 'Julemad': 'k-andesteg', 'Smoothies': 'sm-skovbaer', 'Sovser': 'so-brun', 'Danske klassikere': 'std-hakkeboef', 'Billigt & sundt': 'biksemad', 'Slankemad': 'k-asiatisk-salat-med-foraarsloeg', 'Æg & hurtigt': 'f-roraeg', 'Ris, korn & grød': 'havregrod', 'Wok': 'w-cashew', 'Kinesisk': 'w-cashew', 'Pasta & nudler': 'spaghetti', 'Unges favoritter': 'burger', 'Mexicansk & street food': 'tacos', 'Få ting': 'biksemad' };
  STD_OPSKRIFTER.forEach(function (o) {
    if (o.foto) return;
    for (var i = 0; i < R2.length; i++) if (R2[i][0].test(o.navn) && sti[R2[i][1]]) { o.foto = sti[R2[i][1]]; FOTO_LIGNENDE[o.id] = 1; return }
    var k = KAT[o.kat]; if (k && sti[k]) { o.foto = sti[k]; FOTO_LIGNENDE[o.id] = 1 }
  });
})();

// ===== Rigtige billeder til opskrifterne (ejeren 4.12.2026: »det skal jo vise det, det er«) =====
// 1) Opskrifter med eget foto beholder det.
// 2) Et »lignende« foto bruges kun, hvis det viser SAMME slags ret OG samme hovedingrediens.
// 3) Ellers laves en tegning, der viser rettens slags og de rigtige ingredienser – så billedet aldrig viser en forkert ret.
window.FOTO_TEGNING = window.FOTO_TEGNING || {};
(function () {
  if (typeof STD_OPSKRIFTER !== 'object' || typeof FOTO_LIGNENDE !== 'object') return;
  var RET = [['lasagne','🍝'],['carbonara','🍝'],['spaghetti','🍝'],['bolognese','🍝'],['pasta','🍝'],['penne','🍝'],['tagliatelle','🍝'],['makaroni','🍝'],['nudelsuppe','🍜'],['nudler','🍜'],['ramen','🍜'],['risotto','🍚'],['pizza','🍕'],['burger','🍔'],['tacos','🌮'],['taco','🌮'],['burrito','🌯'],['quesadilla','🫓'],['wraps','🌯'],['wrap','🌯'],['tortilla','🫓'],['enchilada','🌯'],['fajitas','🌯'],['nachos','🌮'],['suppe','🥣'],['salat','🥗'],['gryde','🍲'],['gullasch','🍲'],['karry','🍛'],['curry','🍛'],['dhal','🍛'],['chili','🌶️'],['wok','🥘'],['stegte ris','🍚'],['risret','🍚'],['frikadeller','🧆'],['kødboller','🧆'],['hakkebøf','🍔'],['medister','🌭'],['pølser','🌭'],['biksemad','🍳'],['tærte','🥧'],['quiche','🥧'],['omelet','🍳'],['æggekage','🍳'],['røræg','🍳'],['spejlæg','🍳'],['shakshuka','🍳'],['pandekager','🥞'],['pandekage','🥞'],['vafler','🧇'],['risengrød','🥣'],['havregrød','🥣'],['grød','🥣'],['smoothie','🥤'],['cheesecake','🍰'],['brownies','🍫'],['muffins','🧁'],['cookies','🍪'],['småkager','🍪'],['kage','🍰'],['boller','🥯'],['brød','🍞'],['snegle','🥐'],['scones','🥯'],['crumble','🥧'],['trifli','🍨'],['mousse','🍮'],['dessert','🍨'],['gratin','🧀'],['ovnfad','🍽️'],['ovnret','🍽️'],['frikassé','🍲'],['sandwich','🥪'],['toast','🥪'],['smørrebrød','🥪'],['stjerneskud','🐟'],['sushi','🍣'],['falafel','🧆'],['hummus','🫘'],['kebab','🥙'],['spyd','🍢'],['pita','🥙'],['labskovs','🍲'],['pesto','🌿'],['tabbouleh','🥗'],['ratatouille','🍆'],['minestrone','🥣'],['bowl','🥗'],['poke','🥗'],['paella','🥘'],['moussaka','🍆'],['couscous','🥗'],['pande','🍳'],['flæskesteg','🍖'],['andesteg','🍖'],['oksesteg','🍖'],['svinesteg','🍖'],['kalkunsteg','🍖'],['lammesteg','🍖'],['roastbeef','🥩'],['schnitzel','🍖'],['koteletter','🍖'],['bøffer','🥩'],['bøf','🥩'],['fiskefilet','🐟'],['sylt','🫙'],['pickle','🫙'],['marmelade','🫙']];
  var PROT = [['kyllingelår','🍗'],['kylling','🍗'],['kalkun','🦃'],['oksekød','🥩'],['oksefars','🥩'],['hakket okse','🥩'],['okse','🥩'],['kalv','🥩'],['svinekød','🥩'],['svinemørbrad','🥩'],['mørbrad','🥩'],['flæsk','🥓'],['bacon','🥓'],['skinke','🥓'],['lam','🍖'],['laks','🐟'],['torsk','🐟'],['tun','🐟'],['rejer','🦐'],['sild','🐟'],['makrel','🐟'],['fisk','🐟'],['muslinger','🦪'],['pølse','🌭'],['chorizo','🌭'],['tofu','🌱'],['linser','🫘'],['kikærter','🫘'],['bønner','🫘'],['æg','🥚'],['halloumi','🧀'],['feta','🧀'],['ost','🧀'],['svampe','🍄'],['champignon','🍄'],['spinat','🥬'],['broccoli','🥦'],['blomkål','🥦'],['kartofler','🥔'],['kartoffel','🥔'],['tomat','🍅'],['peberfrugt','🫑'],['squash','🥒'],['agurk','🥒'],['aubergine','🍆'],['majs','🌽'],['gulerød','🥕'],['porre','🧅'],['løg','🧅'],['kål','🥬'],['græskar','🎃'],['æble','🍎'],['banan','🍌'],['jordbær','🍓'],['blåbær','🫐'],['hindbær','🍓'],['bær','🫐'],['chokolade','🍫'],['citron','🍋'],['fløde','🥛'],['hvidløg','🧄'],['ananas','🍍'],['pepperoni','🍕'],['kødsovs','🥫'],['oliven','🫒'],['avocado','🥑'],['ingefær','🫚'],['chili','🌶️'],['peanut','🥜'],['sesam','🌰'],['mango','🥭'],['ærter','🫛'],['bacon','🥓'],['kokos','🥥'],['nødder','🥜'],['ris','🍚'],['nudler','🍜'],['pasta','🍝'],['brød','🥖']];
  var FARVE = { '🍲': ['#f97316', '#b45309'], '🥣': ['#f59e0b', '#ea580c'], '🥗': ['#22c55e', '#15803d'], '🍝': ['#ef4444', '#b91c1c'], '🍜': ['#f59e0b', '#b45309'], '🍛': ['#eab308', '#c2410c'], '🥘': ['#fb923c', '#c2410c'], '🍢': ['#dc2626', '#7c2d12'], '🍰': ['#f472b6', '#be185d'], '🥞': ['#fbbf24', '#d97706'], '🍳': ['#facc15', '#ca8a04'], '🍽️': ['#a78bfa', '#6d28d9'], '🥧': ['#d97706', '#92400e'] };
  function norm(s) { return ' ' + String(s || '').toLowerCase().replace(/[-_–,()]/g, ' ').replace(/\s+/g, ' ') + ' ' }
  function pos(t, w) { var i = -1; while ((i = t.indexOf(w, i + 1)) >= 0) { var a = t[i - 1], b = t[i + w.length]; if (a === ' ' || b === ' ') return i } return -1 }
  function find(t, L) { var r = []; L.forEach(function (x) { var i = pos(t, x[0]); if (i >= 0 && !r.some(function (y) { return y.i <= i && i < y.i + y.w.length })) r.push({ w: x[0], e: x[1], i: i }) }); return r.sort(function (a, b) { return a.i - b.i }) }
  // hvad viser hvert foto? (ud fra de retter, der har fotoet som deres eget)
  var fotoTxt = {};
  STD_OPSKRIFTER.forEach(function (o) { if (o.foto && !FOTO_LIGNENDE[o.id]) fotoTxt[o.foto] = (fotoTxt[o.foto] || '') + norm(o.navn) });
  var fR = {}, fP = {}, idx = {};
  Object.keys(fotoTxt).forEach(function (f) {
    fR[f] = find(fotoTxt[f], RET).map(function (x) { return x.w }); fP[f] = find(fotoTxt[f], PROT).map(function (x) { return x.w });
    fR[f].forEach(function (w) { fP[f].forEach(function (p) { (idx[w + '|' + p] = idx[w + '|' + p] || []).push(f) }) });
  });
  var cache = {};
  var PAL = [['#f97316','#b45309'],['#22c55e','#15803d'],['#ef4444','#b91c1c'],['#3b82f6','#1d4ed8'],['#a855f7','#6d28d9'],['#eab308','#a16207'],['#14b8a6','#0f766e'],['#ec4899','#be185d'],['#64748b','#334155'],['#84cc16','#4d7c0f'],['#06b6d4','#0e7490'],['#f43f5e','#9f1239']];
  function hash(t) { var h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h) }
  function tegning(r, p, navn) {
    var hoved = r[0] ? r[0].e : '🍽️', fyld = p.filter(function (x) { return x.e !== hoved }).map(function (x) { return x.e }).filter(function (e, i, a) { return a.indexOf(e) === i }).slice(0, 4);
    var hv = hash(navn || ''), c = PAL[hv % PAL.length], key = hoved + fyld.join('') + (hv % PAL.length); if (cache[key]) return cache[key];
    if (!c) c = FARVE[hoved] || ['#60a5fa', '#1d4ed8'];
    var midt = fyld[0] || hoved, rund = fyld.slice(1);
    var pos = [[95, 230], [305, 230], [305, 85]], E = 'font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif"';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient><radialGradient id="p" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e5e7eb"/></radialGradient></defs>' +
      '<rect width="400" height="300" fill="url(#g)"/><circle cx="70" cy="40" r="90" fill="#fff" opacity=".12"/><circle cx="360" cy="290" r="110" fill="#000" opacity=".08"/>' +
      '<ellipse cx="200" cy="168" rx="118" ry="112" fill="#000" opacity=".18"/><circle cx="200" cy="155" r="112" fill="url(#p)"/><circle cx="200" cy="155" r="86" fill="none" stroke="#d1d5db" stroke-width="3"/>' +
      '<text x="200" y="190" text-anchor="middle" font-size="104" ' + E + '>' + midt + '</text>' +
      rund.map(function (e, i) { return '<circle cx="' + pos[i][0] + '" cy="' + (pos[i][1] - 18) + '" r="38" fill="#fff" opacity=".95"/><text x="' + pos[i][0] + '" y="' + (pos[i][1] + 2) + '" text-anchor="middle" font-size="46" ' + E + '>' + e + '</text>' }).join('') +
      (midt !== hoved ? '<circle cx="62" cy="62" r="40" fill="#fff" opacity=".95"/><text x="62" y="80" text-anchor="middle" font-size="50" ' + E + '>' + hoved + '</text>' : '') + '</svg>';
    return cache[key] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  var n = { beholdt: 0, foto: 0, tegning: 0 }, brugt = {};
  STD_OPSKRIFTER.forEach(function (o) { if (o.foto && !FOTO_LIGNENDE[o.id]) brugt[o.foto] = 1 });
  STD_OPSKRIFTER.forEach(function (o) {
    if (o.foto && !FOTO_LIGNENDE[o.id]) return;
    var t = norm(o.navn), r = find(t, RET), p = find(t, PROT);
    var rw = r.map(function (x) { return x.w }), pw = p.map(function (x) { return x.w });
    function passer(f) { return f && fR[f] && fR[f].some(function (w) { return rw.indexOf(w) >= 0 }) && (!pw.length || fP[f].indexOf(pw[0]) >= 0) }
    var k = r.length && p.length ? (idx[r[0].w + '|' + p[0].w] || []) : [];
    var fri = [o.foto].concat(k).filter(function (f) { return f && passer(f) && !brugt[f] })[0];
    if (fri) { brugt[fri] = 1; o.foto = fri; FOTO_LIGNENDE[o.id] = 1; n.foto++; return }
    o.foto = tegning(r, p, o.navn); FOTO_LIGNENDE[o.id] = 1; FOTO_TEGNING[o.id] = 1; n.tegning++;
  });
  window._fotoTal = n;
  var gode = STD_OPSKRIFTER.filter(function (o) { return String(o.id).indexOf('v-') !== 0 }), var2 = STD_OPSKRIFTER.filter(function (o) { return String(o.id).indexOf('v-') === 0 });
  STD_OPSKRIFTER.length = 0; Array.prototype.push.apply(STD_OPSKRIFTER, gode.concat(var2));
})();

// ===== Bedre fremgangsmåde i de automatisk lavede opskrifter (ejeren 4.12.2026) =====
(function () {
  if (typeof STD_OPSKRIFTER !== 'object') return;
  var KOED = /kylling|kalkun|okse|svin|flæsk|bacon|lam|kalv|fars|hakket|pølse|chorizo|skinke/, FISK = /laks|torsk|tun|rejer|fisk|sej|rødspætte|makrel|sild/;
  var GROENT = /peberfrugt|squash|broccoli|blomkål|gulerød|porre|spinat|bønner|ærter|kål|champignon|svampe|aubergine|majs|tomat|selleri|pastinak|rødbede|græskar|asparges|sukkerært|agurk|salat|rucola|grønkål|bladbede/;
  function mg(o, ord) { var i = (o.ing || []).find(function (x) { return x.navn && ord && x.navn.indexOf(ord) >= 0 && x.maengde }); return i ? (i.maengde + ' ' + (i.enhed || '') + ' ').replace(/\s+/g, ' ') : '' }
  function grønt(o) { return (o.ing || []).map(function (x) { return x.navn }).filter(function (n) { return n && GROENT.test(n) && !/dåse|syltet/.test(n) }) }
  function bedre(t, o) {
    var m;
    if (/^Tilbered ris\.?$|^Kog risene\.?$/i.test(t)) return 'Skyl ' + (mg(o, 'ris') || '') + 'ris i en sigte, til vandet er klart. Kom dem i en gryde med 1½ gang så meget vand og lidt salt. Bring i kog, læg låg på, og lad dem simre ved svag varme i 12 minutter. Sluk, og lad dem stå 10 minutter med låg på – løft ikke låget undervejs.';
    if (/^Tilbered nudler\.?$|^Kog nudlerne\.?$/i.test(t)) return 'Kog nudlerne i rigeligt vand i 3–4 minutter (se pakken). Hæld vandet fra, og skyl dem kort i koldt vand, så de ikke klistrer sammen.';
    if (/^Tilbered kartoffelmos\.?$/i.test(t)) return 'Skræl kartoflerne, og skær dem i stykker. Kog dem møre i letsaltet vand i ca. 15–20 minutter. Hæld vandet fra, mos dem med en klat smør og lun mælk, til mosen er cremet, og smag til med salt og peber.';
    if (/^Tilbered (kogte )?kartofler\.?$|^Kog kartoflerne\.?$/i.test(t)) return 'Skrub eller skræl kartoflerne. Kom dem i en gryde med koldt vand og lidt salt, bring i kog, og kog dem i 18–20 minutter, til en kniv let glider igennem.';
    if ((m = t.match(/^Kog (.+) efter pakken\.?$/))) return 'Kog ' + m[1] + ' i rigeligt vand med salt efter pakkens anvisning. Smag en bid et minut før tid – ' + m[1] + ' skal have lidt bid. Hæld vandet fra, men gem en kop af kogevandet til sovsen.';
    if ((m = t.match(/^Brun (.+?) med (.+?) i (.+?)\.$/))) {
      var k = m[1], s = 'Pil og hak ' + m[2] + '. Varm ' + m[3] + ' godt op på en stor pande ved høj varme. Dup ' + mg(o, k) + k + ' tør med køkkenrulle, og brun det i to hold i 3–4 minutter, så det får en flot farve – fyld ikke panden for meget. Kom ' + m[2] + ' på de sidste 2 minutter.';
      if (/kylling|kalkun|fars|hakket/.test(k)) s += ' Kødet skal være gennemstegt og ikke rosa i midten.';
      if (FISK.test(k)) s = 'Pil og hak ' + m[2] + '. Varm ' + m[3] + ' op på en pande ved middel-høj varme. Dup ' + mg(o, k) + k + ' tør, og steg det 2–3 minutter på hver side, til det lige er blevet mat. Tag fisken forsigtigt op, og steg ' + m[2] + ' blødt i fedtstoffet. Fisken kommer tilbage til sidst, så den ikke falder fra hinanden.';
      return s;
    }
    if ((m = t.match(/^Tilsæt (.+?)(?:, og krydr med (.+?))?\.$/))) return 'Skyl og skær ' + m[1] + ' i mundrette stykker. Skru ned til middel varme, kom det på panden, og steg det i 4–5 minutter under omrøring, til grøntsagerne er møre, men stadig har lidt bid.' + (m[2] ? ' Krydr med ' + m[2] + ', og rør godt rundt, så det hele får smag.' : '');
    if ((m = t.match(/^Steg det hele (.+?) ved god varme\.$/))) return 'Steg det hele ' + m[1] + ' ved god varme, og rør jævnligt, så intet brænder på. Tilsæt et skvæt vand, hvis det bliver for tørt.';
    if ((m = t.match(/^Tænd ovnen på (\d+) grader\.$/))) return 'Tænd ovnen på ' + m[1] + ' grader (varmluft: ' + (m[1] - 20) + ' grader), så den er varm, når du skal bruge den.';
    if ((m = t.match(/^Kom det i et fad, og bag ved (\d+) grader i (.+?)\.$/))) return 'Kom det i et ovnfast fad, og jævn overfladen. Bag midt i ovnen ved ' + m[1] + ' grader i ' + m[2] + ', til retten er gylden og bobler i kanten. Lad den hvile 5 minutter, før du serverer.';
    if ((m = t.match(/^Hæld (.+?) ved, og kog suppen i (.+?)\.$/))) return 'Hæld ' + m[1] + ' ved, og bring det i kog. Skru ned, og lad suppen småkoge under låg i ' + m[2] + ', til alt er mørt. Skum eventuelt af undervejs.';
    if (/simr under låg i/i.test(t) && !/svag varme/.test(t)) return t.replace(/simr under låg i ([^.]+)\./i, 'simr under låg ved svag varme i $1. Rør et par gange undervejs, og tilsæt lidt vand, hvis det bliver for tørt.');
    if ((m = t.match(/^Bag ved (\d+) grader i (.+?)\.$/))) return 'Tænd ovnen på ' + m[1] + ' grader i god tid. Bag midt i ovnen i ' + m[2] + ', til det er gyldent og sprødt – hold øje de sidste minutter, så det ikke brænder.';
    if (/^Sæt det (skiftevis )?på spyd/.test(t)) return 'Læg træspyd i vand i 30 minutter, så de ikke brænder. ' + t;
    if (/^Vend det lune med snittet salat/.test(t)) return 'Skyl salaten, og snit den fint. Vend det lune fyld med salaten lige før servering, så salaten ikke falder sammen.';
    if ((m = t.match(/^Smag til med (.+?)(?:, og servér med (.+?))?\.$/))) return 'Smag til med ' + m[1] + ' og lidt peber – smag hellere en ekstra gang.' + (m[2] ? ' Servér med ' + m[2] + '.' : '');
    if ((m = t.match(/^Varm (.+?) lige før servering\.$/))) return 'Varm ' + m[1] + ' i ovnen eller på en tør pande i et par minutter lige før servering, så det er lunt og blødt.';
    return t;
  }
  var n = 0;
  STD_OPSKRIFTER.forEach(function (o) {
    if (String(o.id).indexOf('v-') !== 0 || !Array.isArray(o.trin)) return;
    var t = o.trin.map(function (x) { return bedre(x, o) });
    var g = grønt(o);
    var forb = 'Find alle ingredienserne frem, og læs opskriften igennem.' + (g.length ? ' Skyl og skær ' + g.slice(0, 4).join(', ').replace(/, ([^,]*)$/, ' og $1') + ', så de er klar, før du tænder for varmen.' : '');
    if (!/^Find alle/.test(t[0])) t.unshift(forb);
    var tip = KOED.test(o.navn.toLowerCase()) ? 'Rester kan holde 2–3 dage i køleskabet i en lukket boks. Varm dem godt igennem.' : FISK.test(o.navn.toLowerCase()) ? 'Fisk smager bedst samme dag. Rester kan holde 1 dag i køleskabet.' : 'Rester kan holde 2–3 dage i køleskabet i en lukket boks.';
    t.push('💡 ' + tip);
    o.trin = t; o.auto = 1; n++;
  });
  window._trinBedre = n;
})();

// ===== Gruppefotos fra ejeren (4.12.2026): ét foto pr. slags ret til opskrifter uden eget foto =====
(function () {
  if (typeof STD_OPSKRIFTER !== 'object' || typeof FOTO_TEGNING !== 'object') return;
  var G = {"Yoghurtskål": "fotos/grupper/yoghurt-blommer.jpg", "Yoghurtdessert": "fotos/grupper/yoghurt-blommer.jpg", "Yoghurt": "fotos/grupper/yoghurt-blommer.jpg", "Bagte blommer": "fotos/grupper/yoghurt-blommer.jpg", "Bagte ferskner": "fotos/grupper/ferskencobbler2.jpg", "Bagte søde kartofler": "fotos/grupper/soed-kartoffel.jpg", "Bøf": "fotos/grupper/steak-chimichurri.jpg", "Bønner": "fotos/grupper/poelser-boenner.jpg", "Feijoada (bønner": "fotos/grupper/poelser-boenner.jpg", "Baba ganoush (auberginedip)": "fotos/grupper/muhammara.jpg", "Citronkage": "fotos/grupper/citronkage.jpg", "Citronmåne (citronkage": "fotos/grupper/citronkage.jpg", "Burrito-skål": "fotos/grupper/burrito.jpg", "Taco-pande": "fotos/grupper/burrito.jpg", "Fårikål (lam": "fotos/grupper/lammeskank.jpg", "Blomkålssuppe": "fotos/grupper/lys-cremesuppe.jpg", "Cremet blomkålsuppe": "fotos/grupper/lys-cremesuppe.jpg", "Let blomkålsuppe": "fotos/grupper/lys-cremesuppe.jpg", "Kartoffelsuppe": "fotos/grupper/lys-cremesuppe.jpg", "Aspargessuppe": "fotos/grupper/lys-cremesuppe.jpg", "Tomatsuppe": "fotos/grupper/tomatsuppe.jpg", "Cremet tomatsuppe": "fotos/grupper/tomatsuppe.jpg", "Let tomatsuppe": "fotos/grupper/tomatsuppe.jpg", "Gazpacho (kold tomatsuppe)": "fotos/grupper/tomatsuppe.jpg", "Cremet svampesuppe": "fotos/grupper/svampesuppe.jpg", "Let svampesuppe": "fotos/grupper/svampesuppe.jpg", "Billig champignonsuppe": "fotos/grupper/svampesuppe.jpg", "Let svampesuppe uden fløde": "fotos/grupper/svampesuppe.jpg", "Stegt torskerogn": "fotos/grupper/torskerogn.jpg", "Engelsk fisketærte": "fotos/grupper/fisketaerte.jpg", "Fisketærte": "fotos/grupper/fisketaerte.jpg", "Laxpudding (laks og kartoffelgratin)": "fotos/grupper/fisketaerte.jpg", "Filippinsk kyllinge-adobo": "fotos/grupper/adobo.jpg", "Gyoza (stegte dumplings)": "fotos/grupper/gyoza.jpg", "Iskender kebab": "fotos/grupper/kebab-wrap.jpg", "Hjemmelavet kebab": "fotos/grupper/kebab-wrap.jpg", "Chiagrød": "fotos/grupper/chiagroed.jpg", "Røræg": "fotos/grupper/bagel-roeraeg.jpg", "Pølser": "fotos/grupper/poelser-kartofler.jpg", "Pølser på panden": "fotos/grupper/poelser-kartofler.jpg", "Pandekager": "fotos/grupper/pandekager-syltetoej.jpg", "Proteinpandekager": "fotos/grupper/pandekager-syltetoej.jpg", "Amerikanske pandekager": "fotos/grupper/pandekager-syltetoej.jpg", "Tynde pandekager": "fotos/grupper/pandekager-syltetoej.jpg", "Havrepandekager til morgenmad": "fotos/grupper/pandekager-syltetoej.jpg", "Risengrød": "fotos/grupper/risengroed-bagt.jpg", "Risalamande-kage af rester": "fotos/grupper/risengroed-bagt.jpg", "Æblestrudel": "fotos/grupper/aebletaske.jpg", "Friske forårsruller": "fotos/grupper/friske-foraarsruller.jpg", "Plukfisk": "fotos/grupper/fisk-boenner.jpg", "Moqueca (brasiliansk fiskegryde)": "fotos/grupper/fisk-tomat.jpg", "Mini-wraps": "fotos/grupper/wrap.jpg", "Wrap": "fotos/grupper/wrap.jpg", "Salatwraps": "fotos/grupper/wrap.jpg", "Kylling-wraps": "fotos/grupper/wrap.jpg", "Kyllingewraps": "fotos/grupper/wrap.jpg", "Croque monsieur (ristet brød": "fotos/grupper/croque.jpg", "Croque madame": "fotos/grupper/croque.jpg", "Croque monsieur": "fotos/grupper/croque.jpg", "Rugbrødsbidder": "fotos/grupper/avocadotoast.jpg", "Ovnbagt blomkål": "fotos/grupper/blomkaalsboef.jpg", "Hel blomkål": "fotos/grupper/blomkaalsboef.jpg", "Bagte auberginer": "fotos/grupper/fyldte-auberginer.jpg", "Panna cotta": "fotos/grupper/panna-cotta.jpg", "Svinegryde": "fotos/grupper/gullasch.jpg", "Ungarsk gullaschsuppe": "fotos/grupper/gullasch.jpg", "Gullaschsuppe": "fotos/grupper/gullasch.jpg", "Kylling paprikash": "fotos/grupper/gullasch.jpg", "Lecsó (peberfrugt-tomatgryde)": "fotos/grupper/gullasch.jpg", "Bigos (jægergryde": "fotos/grupper/gullasch.jpg", "Rødbedesuppe": "fotos/grupper/borsjtj.jpg", "Let rødbedesuppe": "fotos/grupper/borsjtj.jpg", "Cremet rødbedesuppe": "fotos/grupper/borsjtj.jpg", "Borsjtj (rødbedesuppe)": "fotos/grupper/borsjtj.jpg", "Grøntsagssuppe": "fotos/grupper/minestrone.jpg", "Stor grøntsagssuppe (fylder meget": "fotos/grupper/minestrone.jpg", "Restesuppe": "fotos/grupper/minestrone.jpg", "Tomat-bønnesuppe": "fotos/grupper/minestrone.jpg", "Pasta e fagioli (pasta og bønnesuppe)": "fotos/grupper/minestrone.jpg", "Hvid bønnesuppe": "fotos/grupper/hvid-boennesuppe.jpg", "Fransk løgsuppe": "fotos/grupper/loegsuppe.jpg", "Løgsuppe": "fotos/grupper/loegsuppe.jpg", "Gulerodssuppe": "fotos/grupper/orange-suppe.jpg", "Cremet gulerodsuppe": "fotos/grupper/orange-suppe.jpg", "Let gulerodsuppe": "fotos/grupper/orange-suppe.jpg", "Græskarsuppe": "fotos/grupper/orange-suppe.jpg", "Let græskarsuppe": "fotos/grupper/orange-suppe.jpg", "Cremet græskarsuppe": "fotos/grupper/orange-suppe.jpg", "Søde kartoffel-suppe": "fotos/grupper/orange-suppe.jpg", "Let sødkartoffelsuppe": "fotos/grupper/orange-suppe.jpg", "Cremet sødkartoffelsuppe": "fotos/grupper/orange-suppe.jpg", "Cremet peberfrugtsuppe": "fotos/grupper/orange-suppe.jpg", "Let peberfrugtsuppe": "fotos/grupper/orange-suppe.jpg", "Tunsalat": "fotos/grupper/tun-nicoise.jpg", "Laks og ris": "fotos/grupper/poke-laks.jpg", "Let tofu": "fotos/grupper/tofu-wok.jpg", "Shepherd's pie": "fotos/grupper/hyrdetaerte.jpg", "Engelsk hyrdetærte": "fotos/grupper/hyrdetaerte.jpg", "Hyrdetærte": "fotos/grupper/hyrdetaerte.jpg", "Svenske kødboller": "fotos/grupper/koedboller-hvid-sovs.jpg", "Kyllingeboller": "fotos/grupper/koedboller-hvid-sovs.jpg", "Kotlet schabowy (polsk paneret kotelet)": "fotos/grupper/schnitzel2.jpg", "Saltimbocca (kalv": "fotos/grupper/kylling-kapers.jpg", "Kylling og kartofler": "fotos/grupper/kylling-kapers.jpg", "Pekingand-pandekager": "fotos/grupper/pekingand.jpg", "Gravad laks": "fotos/grupper/laksetatar.jpg", "Rejesalat": "fotos/grupper/rejesalat.jpg", "Rejecocktail": "fotos/grupper/rejesalat.jpg", "Panzanella (brødsalat)": "fotos/grupper/panzanella.jpg", "Fattoush-salat": "fotos/grupper/panzanella.jpg", "Fattoush (salat": "fotos/grupper/panzanella.jpg", "Spanakopita (spinat- og fetatærte)": "fotos/grupper/spanakopita.jpg", "Spanakopita (spinat-fetatærte)": "fotos/grupper/spanakopita.jpg", "Squashpasta": "fotos/grupper/broccolipasta.jpg", "Æggetortilla": "fotos/grupper/frittata.jpg", "Tortilla española (spansk kartoffelomelet)": "fotos/grupper/frittata.jpg", "Rabarberkage": "fotos/grupper/rabarbertaerte.jpg", "Lun chokoladekage": "fotos/grupper/chokolademousse-kage.jpg", "Chokoladefondant": "fotos/grupper/chokolademousse-kage.jpg", "Æggemuffins": "fotos/grupper/frittata.jpg", "Bagte pærer": "fotos/grupper/bagte-paerer.jpg", "Citronkylling": "fotos/grupper/citronkylling.jpg", "Kyllingelår på panden": "fotos/grupper/citronkylling.jpg", "Stegt kylling": "fotos/grupper/citronkylling.jpg", "Piri piri-kylling": "fotos/grupper/citronkylling.jpg", "Pollo al ajillo (hvidløgskylling)": "fotos/grupper/citronkylling.jpg", "Trævlet kylling": "fotos/grupper/pulled-burger.jpg", "Trævlet svinekød": "fotos/grupper/pulled-burger.jpg", "Barbecue-kyllingelår": "fotos/grupper/pulled-burger.jpg", "Kyllinge-fajitas": "fotos/grupper/fajitas.jpg", "Fajita-skål uden tortilla": "fotos/grupper/fajitas.jpg", "Kyllingepande": "fotos/grupper/fajitas.jpg", "Kransekagestykker": "fotos/grupper/kransekage.jpg", "Kokostoppe": "fotos/grupper/kokostoppe.jpg", "Roulade": "fotos/grupper/roulade.jpg", "Enchiladas": "fotos/grupper/enchiladas.jpg", "Saag aloo (spinat og kartofler)": "fotos/grupper/saag-aloo.jpg", "Palak paneer (spinat": "fotos/grupper/saag-aloo.jpg", "Pita": "fotos/grupper/falafel-pita.jpg", "Æg og avocado på knækbrød": "fotos/grupper/aeg-tomat-rugbroed.jpg", "Kyllingesalat": "fotos/grupper/kyllingesalat-asparges.jpg", "Stor kyllingesalat": "fotos/grupper/kyllingesalat-asparges.jpg", "Kartoffelsalat": "fotos/grupper/kartoffelsalat-aeg.jpg", "Grøn kartoffelsalat": "fotos/grupper/kartoffelsalat-aeg.jpg", "Tysk kartoffelsalat": "fotos/grupper/kartoffelsalat-aeg.jpg", "Kyllingesatay": "fotos/grupper/kyllingesatay.jpg", "Mørbradgryde": "fotos/grupper/moerbrad-peber.jpg", "Kofta": "fotos/grupper/kofta.jpg", "Kofta-bøffer": "fotos/grupper/kofta.jpg", "Lammekofta": "fotos/grupper/kofta.jpg", "Fiskegryde": "fotos/grupper/fisk-ratatouille.jpg", "Fiskesuppe": "fotos/grupper/muslingesuppe.jpg", "Muslingesuppe (clam chowder)": "fotos/grupper/muslingesuppe.jpg", "Amerikansk muslingesuppe (clam chowder)": "fotos/grupper/muslingesuppe.jpg", "Billig fiskesuppe": "fotos/grupper/muslingesuppe.jpg", "Bergensk fiskesuppe": "fotos/grupper/muslingesuppe.jpg", "Norsk fiskesuppe": "fotos/grupper/muslingesuppe.jpg", "Mørdejstærte": "fotos/grupper/frugttaerte.jpg", "Butterdejstærte": "fotos/grupper/frugttaerte.jpg", "Is-parfait": "fotos/grupper/parfait.jpg", "Juleparfait": "fotos/grupper/parfait.jpg", "Osso buco": "fotos/grupper/osso-buco.jpg", "Ossobuco": "fotos/grupper/osso-buco.jpg", "Risotto alla milanese": "fotos/grupper/osso-buco.jpg", "Gammeldags oksegryde": "fotos/grupper/braiseret-okse.jpg", "Oksegryde": "fotos/grupper/braiseret-okse.jpg", "Kalvegryde": "fotos/grupper/braiseret-okse.jpg", "Grydesteg": "fotos/grupper/braiseret-okse.jpg", "Sauerbraten (syrlig tysk grydesteg)": "fotos/grupper/braiseret-okse.jpg", "Rinderrouladen (oksebryst-roulader)": "fotos/grupper/kyllingerulle.jpg", "Kyllingebryst svøbt": "fotos/grupper/kyllingerulle.jpg", "Mørbrad": "fotos/grupper/moerbrad.jpg", "Svinemørbrad": "fotos/grupper/moerbrad.jpg", "Nakkesteg": "fotos/grupper/moerbrad.jpg", "Thai-fiskefrikadeller": "fotos/grupper/thai-fiskefrikadeller.jpg", "Kylling-shawarma": "fotos/grupper/shawarma.jpg", "Kyllingeshawarma": "fotos/grupper/shawarma.jpg", "Katsu-kylling": "fotos/grupper/katsu.jpg", "Tonkatsu (paneret svinekotelet)": "fotos/grupper/katsu.jpg", "Orzo": "fotos/grupper/koedboller-orzo.jpg", "Kødboller": "fotos/grupper/koedboller-orzo.jpg", "Albóndigas (kødboller": "fotos/grupper/koedboller-orzo.jpg", "Linsesalat": "fotos/grupper/linsesalat.jpg", "Lun linsesalat": "fotos/grupper/linsesalat.jpg", "Selleri-suppe": "fotos/grupper/selleri-pastinaksuppe.jpg", "Sellerisuppe": "fotos/grupper/selleri-pastinaksuppe.jpg", "Let sellerisuppe": "fotos/grupper/selleri-pastinaksuppe.jpg", "Cremet sellerisuppe": "fotos/grupper/selleri-pastinaksuppe.jpg", "Pastinaksuppe": "fotos/grupper/selleri-pastinaksuppe.jpg", "Let pastinaksuppe": "fotos/grupper/selleri-pastinaksuppe.jpg", "Cremet pastinaksuppe": "fotos/grupper/selleri-pastinaksuppe.jpg", "Pastinak- og æblesuppe": "fotos/grupper/selleri-pastinaksuppe.jpg", "Bruschetta": "fotos/grupper/bruschetta.jpg", "Crostini": "fotos/grupper/bruschetta.jpg", "Focaccia": "fotos/grupper/focaccia.jpg", "Toast": "fotos/grupper/toast.jpg", "Ostesandwich": "fotos/grupper/toast.jpg", "Fastelavnsboller": "fotos/grupper/fastelavnsbolle.jpg", "Julekugler af kage og chokolade": "fotos/grupper/troefler.jpg", "Cheesecake": "fotos/grupper/cheesecake.jpg", "Bagt ostekage (New York cheesecake)": "fotos/grupper/cheesecake.jpg", "Nem ostekage uden bagning": "fotos/grupper/cheesecake.jpg", "Bagt feta": "fotos/grupper/bagt-feta.jpg", "Chili-ostegratin": "fotos/grupper/bagt-feta.jpg", "Gemista (fyldte tomater og peberfrugter)": "fotos/grupper/fyldte-tomater.jpg", "Mujaddara (linser": "fotos/grupper/mujaddara.jpg", "Mujaddara (linser og ris": "fotos/grupper/mujaddara.jpg", "Linser og ris": "fotos/grupper/mujaddara.jpg", "Cremet polenta": "fotos/grupper/polenta.jpg", "Fiskeburger": "fotos/grupper/fiskeburger.jpg", "Laksesalat": "fotos/grupper/laksesalat.jpg", "Thai-rejer": "fotos/grupper/rejekarry.jpg", "Goa-fiskekarry": "fotos/grupper/rejekarry.jpg", "Bønneburger": "fotos/grupper/boenneburger.jpg", "Bønnebøffer": "fotos/grupper/boenneburger.jpg", "Blomkålsgratin": "fotos/grupper/blomkaalsgratin.jpg", "Laksefrikadeller": "fotos/grupper/laksefrikadeller.jpg", "Ovnbagt sej": "fotos/grupper/hvid-fisk.jpg", "Ovnbagt torsk": "fotos/grupper/hvid-fisk.jpg", "Let sej": "fotos/grupper/hvid-fisk.jpg", "Let torsk": "fotos/grupper/hvid-fisk.jpg", "Torsk": "fotos/grupper/hvid-fisk.jpg", "Sej": "fotos/grupper/hvid-fisk.jpg", "Fisk": "fotos/grupper/hvid-fisk.jpg", "Stegt sej": "fotos/grupper/hvid-fisk.jpg", "Dampet torsk": "fotos/grupper/hvid-fisk.jpg", "Dampet fisk": "fotos/grupper/hvid-fisk.jpg", "Lagkage": "fotos/grupper/lagkage.jpg", "Pandekagelagkage": "fotos/grupper/lagkage.jpg", "Jordbærlagkage": "fotos/grupper/lagkage.jpg", "Fødselsdagslagkage": "fotos/grupper/lagkage.jpg", "Stegte sild": "fotos/grupper/stegte-sild.jpg", "Kage": "fotos/grupper/kage.jpg", "Saftig kage": "fotos/grupper/kage.jpg", "Yoghurtkage": "fotos/grupper/kage.jpg", "Muffinskage": "fotos/grupper/kage.jpg", "Sandkage": "fotos/grupper/kage.jpg", "Nem sandkage": "fotos/grupper/kage.jpg", "Kagebarer": "fotos/grupper/kage.jpg", "Biksemad": "fotos/grupper/biksemad.jpg", "Stuvning": "fotos/grupper/stuvning.jpg", "Juleknas": "fotos/grupper/juleknas.jpg", "Fyldte squash": "fotos/grupper/fyldte-squash.jpg", "Quinoa-skål": "fotos/grupper/quinoasalat.jpg", "Perlebygsalat": "fotos/grupper/quinoasalat.jpg", "Couscoussalat": "fotos/grupper/quinoasalat.jpg", "Tagine": "fotos/grupper/groentsagstagine.jpg", "Couscous": "fotos/grupper/groentsagstagine.jpg", "Kyllingetagine": "fotos/grupper/groentsagstagine.jpg", "Dal tadka (gule linser": "fotos/grupper/dal.jpg", "Røde linser på panden": "fotos/grupper/dal.jpg", "Linsegryde": "fotos/grupper/dal.jpg", "Linser": "fotos/grupper/dal.jpg", "Misir wat (etiopisk linsegryde)": "fotos/grupper/dal.jpg", "Grøntsagskarry": "fotos/grupper/dal.jpg", "Ribbensteg": "fotos/grupper/ribbensteg.jpg", "Lammekoteletter": "fotos/grupper/lammekoteletter.jpg", "Lammekølle": "fotos/grupper/lammekoteletter.jpg", "Gnocchi": "fotos/grupper/gnocchi.jpg", "Makaroni": "fotos/grupper/makaroni-ost.jpg", "Amerikansk makaroni": "fotos/grupper/makaroni-ost.jpg", "Pastagratin": "fotos/grupper/makaroni-ost.jpg", "Let tun": "fotos/grupper/tun.jpg", "Tun på panden": "fotos/grupper/tun.jpg", "Moules frites (muslinger": "fotos/grupper/muslinger.jpg", "Billige fiskefrikadeller af sej": "fotos/grupper/fiskefrikadeller.jpg", "Makrel": "fotos/grupper/makrel-rugbroed.jpg", "Lun makrel": "fotos/grupper/makrel-rugbroed.jpg", "Andebryst": "fotos/grupper/andesteg.jpg", "And": "fotos/grupper/andelaar.jpg", "Helstegt and": "fotos/grupper/andelaar.jpg", "Souvlaki": "fotos/grupper/souvlaki.jpg", "Gyros": "fotos/grupper/souvlaki.jpg", "Boeuf stroganoff": "fotos/grupper/stroganoff.jpg", "Svampe-stroganoff": "fotos/grupper/stroganoff.jpg", "Jägerschnitzel": "fotos/grupper/wienerschnitzel.jpg", "Spaghetti carbonara": "fotos/grupper/carbonara.jpg", "Kyllingechili": "fotos/grupper/chili-con-carne.jpg", "Texas-chili": "fotos/grupper/chili-con-carne.jpg", "Let chili con carne": "fotos/grupper/chili-con-carne.jpg", "Kylling tikka masala": "fotos/grupper/butter-chicken.jpg", "Let kylling tikka": "fotos/grupper/butter-chicken.jpg", "Let kyllingekarry": "fotos/grupper/butter-chicken.jpg", "Falafel": "fotos/grupper/falafel.jpg", "Hummus": "fotos/grupper/falafel.jpg", "Hjemmelavet hummus": "fotos/grupper/falafel.jpg", "Mini-tærter": "fotos/grupper/quiche.jpg", "Kartoffel- og porretærte": "fotos/grupper/quiche.jpg", "Porre-ostetærte": "fotos/grupper/quiche.jpg", "Wok": "fotos/grupper/kyllingewok.jpg", "Let kyllingewok": "fotos/grupper/kyllingewok.jpg", "Kyllingewok": "fotos/grupper/kyllingewok.jpg", "Kalkunbryst": "fotos/grupper/kalkunbryst.jpg", "Kalvesteg": "fotos/grupper/kalkunbryst.jpg", "Svinekam": "fotos/grupper/kalkunbryst.jpg", "Kartoffel- og porresuppe": "fotos/grupper/kartoffel-porresuppe.jpg", "Let kartoffel-porresuppe": "fotos/grupper/kartoffel-porresuppe.jpg", "Cremet kartoffel-porresuppe": "fotos/grupper/kartoffel-porresuppe.jpg", "Kartoffel-porresuppe": "fotos/grupper/kartoffel-porresuppe.jpg", "Porresuppe": "fotos/grupper/kartoffel-porresuppe.jpg", "Lasagne": "fotos/grupper/lasagne.jpg", "Lasagne bolognese": "fotos/grupper/lasagne.jpg", "Kyllingelasagne": "fotos/grupper/lasagne.jpg", "Kyllingebryst fyldt": "fotos/grupper/fyldt-kyllingebryst.jpg", "Let laks": "fotos/grupper/laks.jpg", "Laks": "fotos/grupper/laks.jpg", "Ovnlaks": "fotos/grupper/laks.jpg", "Laks på bagepladen": "fotos/grupper/laks.jpg", "Karamelliseret laks": "fotos/grupper/laks.jpg", "Kærnemælkskoldskål": "fotos/grupper/koldskaal.jpg", "Paneret fisk": "fotos/grupper/paneret-fisk.jpg", "Paneret rødspætte": "fotos/grupper/paneret-fisk.jpg", "Panerede fiskefileter": "fotos/grupper/paneret-fisk.jpg", "Forloren hare": "fotos/grupper/forloren-hare.jpg", "Farsbrød": "fotos/grupper/forloren-hare.jpg", "Amerikansk farsbrød": "fotos/grupper/forloren-hare.jpg", "Gammeldags æblekage": "fotos/grupper/aeblekage.jpg", "Æbletrifli": "fotos/grupper/aeblekage.jpg", "Trifli": "fotos/grupper/aeblekage.jpg", "Kyllingefrikadeller": "fotos/grupper/frikadeller.jpg", "Frikadeller af kylling": "fotos/grupper/frikadeller.jpg", "Julefrikadeller": "fotos/grupper/frikadeller.jpg", "Kalkunfrikadeller": "fotos/grupper/frikadeller.jpg", "Flæskestegssandwich": "fotos/grupper/flaeskestegssandwich.jpg", "Hakkebøf": "fotos/grupper/hakkeboef.jpg", "Mager hakkebøf": "fotos/grupper/hakkeboef.jpg", "Bøffer": "fotos/grupper/hakkeboef.jpg", "Kalkunbøffer": "fotos/grupper/hakkeboef.jpg", "Kyllingebøffer": "fotos/grupper/hakkeboef.jpg", "Tarteletter": "fotos/grupper/tarteletter.jpg", "Boller": "fotos/grupper/boller-i-selleri.jpg", "Æg og rejer på rugbrød": "fotos/grupper/aeg-og-rejer.jpg", "Æg og rejer til julefrokost": "fotos/grupper/aeg-og-rejer.jpg", "Rejer på franskbrød til julefrokost": "fotos/grupper/aeg-og-rejer.jpg", "Smørrebrød": "fotos/grupper/aeg-og-rejer.jpg", "Kartoffelmad": "fotos/grupper/kartoffelmad.jpg", "Pølsegryde": "fotos/grupper/poelsegryde.jpg", "Pølseret": "fotos/grupper/poelsegryde.jpg", "Schnitzel": "fotos/grupper/schnitzel.jpg", "Kyllingeschnitzel": "fotos/grupper/schnitzel.jpg", "Wienerschnitzel": "fotos/grupper/wienerschnitzel.jpg", "Paneret kotelet": "fotos/grupper/schnitzel.jpg", "Linsesuppe": "fotos/grupper/linsesuppe.jpg", "Let linsesuppe": "fotos/grupper/linsesuppe.jpg", "Cremet linsesuppe": "fotos/grupper/linsesuppe.jpg", "Røde linser": "fotos/grupper/linsesuppe.jpg", "Tyrkisk linsesuppe (mercimek)": "fotos/grupper/linsesuppe.jpg", "Crumble": "fotos/grupper/crumble.jpg", "Lun æblecrumble": "fotos/grupper/crumble.jpg", "Æblesmuldrekage": "fotos/grupper/crumble.jpg", "Kogt hamburgerryg": "fotos/grupper/kogt-hamburgerryg.jpg", "Hamburgerryg": "fotos/grupper/kogt-hamburgerryg.jpg", "Fyldte bagekartofler": "fotos/grupper/fyldte-bagekartofler.jpg", "Bagekartofler": "fotos/grupper/fyldte-bagekartofler.jpg", "Stegt flæsk": "fotos/grupper/stegt-flaesk.jpg", "Gratin": "fotos/grupper/gratin.jpg", "Krebinetter": "fotos/grupper/krebinetter.jpg", "Fyldte peberfrugter": "fotos/grupper/fyldte-peberfrugter.jpg", "Karbonader": "fotos/grupper/karbonader.jpg", "Medisterpølse": "fotos/grupper/medisterpoelse.jpg", "Medister": "fotos/grupper/medisterpoelse.jpg", "Julekonfekt": "fotos/grupper/julekonfekt.jpg", "Konfekt": "fotos/grupper/julekonfekt.jpg", "Hjemmelavet marcipankonfekt": "fotos/grupper/julekonfekt.jpg", "Julekugler uden bagning": "fotos/grupper/julekugler.jpg", "Kugler uden bagning": "fotos/grupper/julekugler.jpg", "Julekugler": "fotos/grupper/julekugler.jpg", "Kokoskugler": "fotos/grupper/julekugler.jpg", "Nougatkugler": "fotos/grupper/julekugler.jpg", "Kanelkugler uden bagning": "fotos/grupper/julekugler.jpg", "Kikærter": "fotos/grupper/kikaerter.jpg", "Let kikærter": "fotos/grupper/kikaerter.jpg", "Kikærter på panden": "fotos/grupper/kikaerter.jpg", "Risotto": "fotos/grupper/risotto.jpg", "Billig risotto": "fotos/grupper/risotto.jpg", "Svamperisotto": "fotos/grupper/svamperisotto.jpg", "Brunkager": "fotos/grupper/brunkager.jpg", "Pebernødder": "fotos/grupper/pebernoedder.jpg", "Julesmåkager": "fotos/grupper/chokoladecookies.jpg", "Småkager": "fotos/grupper/chokoladecookies.jpg", "Amerikanske småkager": "fotos/grupper/chokoladecookies.jpg", "Glaseret hamburgerryg": "fotos/grupper/glaseret-hamburgerryg.jpg", "Gåsesteg": "fotos/grupper/gaasesteg.jpg", "Andesteg": "fotos/grupper/andesteg.jpg", "Vegetarisk nøddesteg": "fotos/grupper/vegetarisk-noeddesteg.jpg", "Gryde": "fotos/grupper/g01.jpg", "Ovnfad": "fotos/grupper/g02.jpg", "Pande": "fotos/grupper/g03.jpg", "Suppe": "fotos/grupper/g04.jpg", "Lun salat": "fotos/grupper/g05.jpg", "Spyd": "fotos/grupper/g06.jpg", "Skål": "fotos/grupper/g07.jpg", "Smoothie": "fotos/grupper/g08.jpg", "Salat": "fotos/grupper/g09.jpg", "Billig pasta": "fotos/grupper/g10.jpg", "Let ovnret": "fotos/grupper/g11.jpg", "Pastasalat": "fotos/grupper/g12.jpg", "Let wok uden ris": "fotos/grupper/g13.jpg", "Billig risret": "fotos/grupper/g14.jpg", "Pasta": "fotos/grupper/g15.jpg", "Frikadeller": "fotos/grupper/g16.jpg", "Flæskesteg": "fotos/grupper/g17.jpg", "Kylling": "fotos/grupper/g18.jpg", "Wraps": "fotos/grupper/g19.jpg", "Billig tomatgryde": "fotos/grupper/g20.jpg", "Kalkun": "fotos/grupper/g21.jpg", "Forretssalat": "fotos/grupper/g22.jpg", "Mørbradbøffer": "fotos/grupper/g23.jpg", "Svinekoteletter": "fotos/grupper/g24.jpg", "Hakkebøffer": "fotos/grupper/g25.jpg", "Ovnbagt laks": "fotos/grupper/g26.jpg", "Omelet": "fotos/grupper/g27.jpg", "Kogt torsk": "fotos/grupper/g28.jpg", "Fiskefrikadeller": "fotos/grupper/g29.jpg", "Stegt rødspætte": "fotos/grupper/g30.jpg", "Svinekød": "fotos/grupper/g31.jpg", "Tofu": "fotos/grupper/g32.jpg", "Rejer": "fotos/grupper/g33.jpg", "Spinatsalat": "fotos/grupper/g34.jpg", "Rucolasalat": "fotos/grupper/g35.jpg", "Hjertesalat": "fotos/grupper/g36.jpg", "Grønkålsalat": "fotos/grupper/g37.jpg", "Spidskålsalat": "fotos/grupper/g38.jpg", "Æggekage": "fotos/grupper/g39.jpg", "Tærte": "fotos/grupper/g40.jpg"};
  var LAND = /^(Dansk|Fransk|Italiensk|Græsk|Spansk|Kinesisk|Japansk|Indisk|Thai|Thailandsk|Mexicansk|Amerikansk|Tyrkisk|Libanesisk|Marokkansk|Vietnamesisk|Koreansk|Indonesisk|Ungarsk|Tysk|Engelsk|Svensk|Norsk|Polsk|Persisk|Etiopisk|Brasiliansk|Peruviansk|Caribisk|Mellemøstlig|Nordisk|Vestafrikansk|Portugisisk|Russisk|Afrikansk|Arabisk|Asiatisk|Hollandsk|Østrigsk|Irsk|Cubansk|Argentinsk|Filippinsk|Malaysisk|Pakistansk|Georgisk|Ukrainsk|Finsk)\s+/;
  var n = 0;
  STD_OPSKRIFTER.forEach(function (o) {
    if (!FOTO_TEGNING[o.id]) return;
    var b = String(o.navn).replace(LAND, '').split(/ med | i | – |, /)[0].trim(); b = b.charAt(0).toUpperCase() + b.slice(1);
    var A = { 'Billig suppe': 'Suppe', 'Hverdagsgryde': 'Gryde', 'Ovnret': 'Let ovnret', 'Billigt kartoffelfad': 'Ovnfad', 'Billigt tortillafad': 'Ovnfad', 'Kyllingebryst': 'Kylling', 'Kyllingelår': 'Kylling', 'Kogt kylling': 'Kylling', 'Oksekød': 'Svinekød', 'Børnepasta': 'Pasta', 'Lun kartoffelsalat': 'Salat' };
    if (!G[b] && /spyd$/i.test(b)) b = 'Spyd'; if (!G[b] && A[b]) b = A[b];
    if (G[b]) { o.foto = G[b]; delete FOTO_TEGNING[o.id]; o.gruppefoto = 1; n++ }
  });
  window._gruppeFoto = n;
})();

// ===== Madfotos 441–480 fra ejeren (4.12.2026): eget foto til retter, der før havde tegning eller et foto delt med mange =====
(function () {
  if (typeof STD_OPSKRIFTER !== 'object') return;
  var FT = (typeof FOTO_TEGNING === 'object') ? FOTO_TEGNING : {};
  var M = [
    [/^Tærte med kylling,/, 'kyllingetaerte-butterdej'],
    [/^Saltet oksebryst/, 'oksebryst-loegsovs'],
    [/^Havregrød med (revet )?æble/, 'havregroed-aeble'],
    [/^Placki/, 'roestikartofler-spejlaeg'],
    [/^Bønnechili/, 'boennechili-soed-kartoffel'],
    [/^Stegt rødspætte med persille/, 'citrontunge-persillekartofler'],
    [/^Pasta med laks.* i flødesovs/, 'pasta-roeget-laks'],
    [/^Banankage af overmodne bananer/, 'bananbroed-valnoedder'],
    [/^Bagte ananas/, 'karamelliseret-ananas'],
    [/^Kylling i mangokarry/, 'kylling-madras'],
    [/^Empanadas/, 'okseempanadas'],
    [/^Crostini med ricotta og honning/, 'ricottatoast-brombaer'],
    [/^Fyldte søde kartofler/, 'soed-kartoffel-linser'],
    [/^Fiskeboller i karry/, 'fiskeboller-karry'],
    [/^Ovnlaks med broccoli/, 'appelsinglaseret-laks'],
    [/^Hindbærtrifli/, 'hindbaertrifli'],
    [/^(Klæbris med mango|Mango med klæbris)/, 'kokosrisbudding-mango'],
    [/^Småkager med citron/, 'citronsmaakager']
  ];
  var antal = {};
  STD_OPSKRIFTER.forEach(function (o) { if (o.foto) antal[o.foto] = (antal[o.foto] || 0) + 1 });
  var n = 0;
  STD_OPSKRIFTER.forEach(function (o) {
    var navn = String(o.navn);
    if (!(FT[o.id] || !o.foto || antal[o.foto] > 3)) return;
    for (var i = 0; i < M.length; i++) if (M[i][0].test(navn)) {
      o.foto = 'fotos/grupper/' + M[i][1] + '.jpg'; delete FT[o.id]; o.gruppefoto = 1; n++; break;
    }
  });
  window._madfotos441 = n;
})();
