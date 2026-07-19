<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <title>PDF Invoice</title>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    
    <style>
    .invoice-box{
        max-width:800px;
        margin:auto;
        padding:30px;
        border:1px solid #eee;
        /*box-shadow:0 0 10px rgba(0, 0, 0, .15);*/
        font-size:16px;
        line-height:24px;
        font-family:'Helvetica Neue', 'Helvetica', Helvetica, Arial, sans-serif;
        color:#555;
    }
    
    .invoice-box table{
        width:100%;
        line-height:inherit;
        text-align:left;
    }
    
    .invoice-box table td{
        padding:5px;
        vertical-align:top;
    }
    
    .invoice-box table tr td:nth-child(2){
        text-align:right;
    }
    
    .invoice-box table tr.top table td{
        padding-bottom:20px;
    }
    
    .invoice-box table tr.top table td.title{
        font-size:45px;
        line-height:45px;
        color:#333;
    }
    
    .invoice-box table tr.information table td{
        padding-bottom:40px;
    }
    
    .invoice-box table tr.heading td{
        background:#eee;
        border-bottom:1px solid #ddd;
        font-weight:bold;
    }
    
    .invoice-box table tr.details td{
        padding-bottom:20px;
    }
    
    .invoice-box table tr.item td{
        border-bottom:1px solid #eee;
    }
    
    .invoice-box table tr.item.last td{
        border-bottom:none;
    }
    
    .invoice-box table tr.total td:nth-child(2){
        border-top:2px solid #eee;
        font-weight:bold;
    }
    
    @media only screen and (max-width: 600px) {
        .invoice-box table tr.top table td{
            width:100%;
            display:block;
            text-align:center;
        }
        
        .invoice-box table tr.information table td{
            width:100%;
            display:block;
            text-align:center;
        }
    }
    </style>
</head>

<body>
    <div class="invoice-box">
        <table cellpadding="0" cellspacing="0">
            
            <tr class="top">
                <td colspan="4" style="text-align: center;">
                    <h2>{{$invoice->title}}</h2>
                    <p>{{$invoice->docType}}</p>
                </td>
            </tr>

            <tr class="top">
                <td colspan="4">
                    <table>
                        <tr>
                            <td class="title">
                                @if ( isset($invoice->logo) && !empty($invoice->logo) ) 
                                    <img src="{{$invoice->logo}}" style="width:100%; max-width:120px;">
                                @else
                                    <img src="{{$invoice->file}}" style="width:100%; max-width:120px;">
                                @endif
                            </td>

                            <td>
                                <strong>Invoice #:</strong> 
                                @if ( isset($invoice->number) && !empty($invoice->number) )
                                    {{$invoice->number}}<br><br/>
                                @else
                                    {{rand(5, 15)}}<br><br/>
                                @endif
                                @if ( isset($invoice->date1) && !empty($invoice->date1) ) 
                                <strong>{{$invoice->dateKey}}:</strong> {{$invoice->date1}}<br>
                                @endif
                                @if ( isset($invoice->dueDate1) && !empty($invoice->dueDate1) )
                                <strong>{{$invoice->dueDateKey}}:</strong> {{$invoice->dueDate1}}
                                @endif
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>

            <tr class="information">
                <td colspan="4">
                    <table>
                        <tr>
                            <td>
                                @if ( isset($invoice->from) && !empty($invoice->from) && $invoice->from !== 'null' )
                                <strong>{{$invoice->fromKey}}:</strong> {{$invoice->from}}<br>
                                @endif
                                @if ( isset($invoice->phone) && !empty($invoice->phone) && $invoice->phone !== 'null' )
                                <strong>Phone #:</strong> {{$invoice->phone}}<br>
                                @endif
                                @if ( isset($invoice->address) && !empty($invoice->address) && $invoice->address !== 'null' )
                                <strong>Address:</strong> {{$invoice->address}}<br>
                                @endif
                            </td>
                            
                            <td>
                                @if ( isset($invoice->billTo) && !empty($invoice->billTo) )
                                <strong>{{$invoice->billKey}}:</strong> {{$invoice->billTo}}<br><br>
                                @endif
                                <strong>{{$invoice->balanceKey}}:</strong> $ {{$invoice->balance}}
                            </td>
                            <!-- <td> <br></td> -->
                        </tr>
                    </table>
                </td>
            </tr>
            
            <tr class="heading">
                <td>{{$invoice->itemDescription}}</td>
                <td>{{$invoice->itemQuantity}}</td>
                <td>{{$invoice->itemRate}}</td>
                <td>{{$invoice->itemAmount}}</td>
            </tr>
            
            @foreach ( $invoice->items as $item )
                @if ( isset($item->description) && !empty($item->description) && isset($item->unitCost) && !empty($item->unitCost)  )
                <tr class="item">
                    <td>{{$item->description}}</td>
                    <td style="text-align: center;">{{$item->quantity}}</td>
                    <td style="text-align: center;">{{$item->unitCost}}</td>
                    <td style="text-align: center;">{{$item->amount}}</td>
                </tr>
                @endif
            @endforeach
            
            <tr><td></td></tr>

            <tr class="">
                <!-- <td></td><td></td> -->
                <td colspan="3" style="text-align: right;">
                    <strong> {{$invoice->subTotalKey}}: </strong>
                </td>
                <td style="text-align: center;">
                    $ {{$invoice->subTotal}}
                </td>
            </tr>

            @if ( isset($invoice->discount) && !empty($invoice->discount) )
            <tr class="">
                <!-- <td></td><td></td> -->
                <td colspan="3" style="text-align: right;">
                    <strong> {{$invoice->discountKey}}: </strong>
                </td>
                <td style="text-align: center;">
                    {{$invoice->discount}} {{$invoice->discountType == 'percent' ? '%' : '$' }}
                </td>
            </tr>
            @endif

            @if ( isset($invoice->tax) && !empty($invoice->tax) )
            <tr class="">
                <!-- <td></td><td></td> -->
                <td colspan="3" style="text-align: right;">
                    <strong> {{$invoice->taxKey}}: </strong>
                </td>
                <td style="text-align: center;">
                    {{$invoice->tax}} {{$invoice->taxType == 'percent' ? '%' : '$' }}
                </td>
            </tr>
            @endif

            @if ( isset($invoice->shipping) && !empty($invoice->shipping) )
            <tr class="">
                <!-- <td></td><td></td> -->
                <td colspan="3" style="text-align: right;">
                    <strong> {{$invoice->shippingKey}}: </strong>
                </td>
                <td style="text-align: center;">
                    $ {{$invoice->shipping}}
                </td>
            </tr>
            @endif

            {{-- @if ( isset($invoice->total) && !empty($invoice->total) ) --}}
            <tr class="">
                <!-- <td></td><td></td> -->
                <td colspan="3" style="text-align: right;">
                    <strong> {{$invoice->totalKey}}: </strong>
                </td>
                <td style="text-align: center;">
                    $ {{$invoice->total}}
                </td>
            </tr>
            {{-- @endif --}}

            {{-- @if ( isset($invoice->amountPaid) && !empty($invoice->amountPaid) ) --}}            
            <tr class="">
                <!-- <td></td><td></td> -->
                <td colspan="3" style="text-align: right;">
                    <strong> {{$invoice->amountPaidKey}}: </strong>
                </td>
                <td style="text-align: center;">
                    $ {{$invoice->amountPaid}}
                </td>
            </tr>
            {{-- @endif  --}}

            @if ( isset($invoice->notes) && !empty($invoice->notes) )
            <tr class="">
                <td colspan="4">
                    <strong>{{$invoice->notesKey}}: </strong><br/>
                    {!! $invoice->notes !!}
                </td>
            </tr>
            @endif

            @if ( isset($invoice->terms) && !empty($invoice->terms) )
            <tr class="">
                <td colspan="4">
                    <strong>{{$invoice->termsKey}}: </strong><br>
                    {!! $invoice->terms !!}
                </td>
            </tr>
            @endif
        </table>
    </div>
</body>
</html>
